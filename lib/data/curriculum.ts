import { Prisma } from "@prisma/client";
import { cache } from "react";

import { prisma } from "@/lib/prisma";

export type ModuleWithLessons = Prisma.ModuleGetPayload<{
  include: {
    lessons: {
      include: {
        exercises: true;
      };
    };
  };
}>;

export type LessonWithExercises = Prisma.LessonGetPayload<{
  include: {
    module: true;
    exercises: true;
  };
}>;

export type LessonSequenceItem = {
  moduleSlug: string;
  moduleTitle: string;
  lessonSlug: string;
  lessonTitle: string;
};

export type LessonProgress = {
  lessonId: string;
  lessonSlug: string;
  completed: boolean;
  passedCount: number;
  totalCount: number;
};

export type ModuleProgress = {
  moduleId: string;
  moduleSlug: string;
  completedLessons: number;
  totalLessons: number;
  lessons: LessonProgress[];
};

export type ProgressSummary = {
  totalCompleted: number;
  totalLessons: number;
  modules: ModuleProgress[];
};

function toErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Error desconocido";
}

function buildZeroProgress(modules: ModuleWithLessons[]): ProgressSummary {
  const moduleProgress = modules.map((module) => {
    const lessons = module.lessons.map((lesson) => {
      const totalCount = lesson.exercises.length;
      return {
        lessonId: lesson.id,
        lessonSlug: lesson.slug,
        // A lesson with 0 exercises is never "completed" — consistent with the auth path
        completed: false,
        passedCount: 0,
        totalCount,
      } satisfies LessonProgress;
    });

    return {
      moduleId: module.id,
      moduleSlug: module.slug,
      completedLessons: 0,
      totalLessons: lessons.length,
      lessons,
    } satisfies ModuleProgress;
  });

  return {
    totalCompleted: 0,
    totalLessons: moduleProgress.reduce(
      (sum, module) => sum + module.totalLessons,
      0
    ),
    modules: moduleProgress,
  };
}

const getPassedExerciseIds = cache(async (userId: string): Promise<Set<string>> => {
  const passedAttempts = await prisma.attempt.findMany({
    where: {
      passed: true,
      userId,
    },
    select: { exerciseId: true },
    distinct: ["exerciseId"],
  });

  return new Set(passedAttempts.map((attempt) => attempt.exerciseId));
});

export const getModules = cache(async (): Promise<ModuleWithLessons[]> => {
  try {
    return await prisma.module.findMany({
      orderBy: { order: "asc" },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: {
            exercises: {
              orderBy: [{ type: "asc" }, { order: "asc" }],
            },
          },
        },
      },
    });
  } catch (error: unknown) {
    throw new Error(`Error al obtener los módulos: ${toErrorMessage(error)}`);
  }
});

export async function getProgress(
  modules: ModuleWithLessons[],
  userId?: string
): Promise<ProgressSummary> {
  try {
    if (!userId) {
      return buildZeroProgress(modules);
    }

    const passedExerciseIds = await getPassedExerciseIds(userId);

    const moduleProgress = modules.map((module) => {
      const lessons = module.lessons.map((lesson) => {
        const passedCount = lesson.exercises.filter((exercise) =>
          passedExerciseIds.has(exercise.id)
        ).length;
        const totalCount = lesson.exercises.length;
        // Require at least 1 exercise to count as completed — consistent with buildZeroProgress
        const completed =
          totalCount > 0 &&
          lesson.exercises.every((exercise) =>
            passedExerciseIds.has(exercise.id)
          );

        return {
          lessonId: lesson.id,
          lessonSlug: lesson.slug,
          completed,
          passedCount,
          totalCount,
        } satisfies LessonProgress;
      });

      const completedLessons = lessons.filter((lesson) => lesson.completed).length;

      return {
        moduleId: module.id,
        moduleSlug: module.slug,
        completedLessons,
        totalLessons: lessons.length,
        lessons,
      } satisfies ModuleProgress;
    });

    const totalCompleted = moduleProgress.reduce(
      (sum, module) => sum + module.completedLessons,
      0
    );
    const totalLessons = moduleProgress.reduce(
      (sum, module) => sum + module.totalLessons,
      0
    );

    return {
      totalCompleted,
      totalLessons,
      modules: moduleProgress,
    };
  } catch (error: unknown) {
    throw new Error(`Error al calcular el progreso: ${toErrorMessage(error)}`);
  }
}

export async function getModuleBySlug(
  slug: string
): Promise<ModuleWithLessons | null> {
  try {
    return await prisma.module.findUnique({
      where: { slug },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: {
            exercises: {
              orderBy: [{ type: "asc" }, { order: "asc" }],
            },
          },
        },
      },
    });
  } catch (error: unknown) {
    throw new Error(`Error al obtener el módulo: ${toErrorMessage(error)}`);
  }
}

export async function getLessonBySlug(
  moduleSlug: string,
  lessonSlug: string
): Promise<LessonWithExercises | null> {
  try {
    return await prisma.lesson.findFirst({
      where: {
        slug: lessonSlug,
        module: {
          slug: moduleSlug,
        },
      },
      include: {
        module: true,
        exercises: {
          orderBy: [{ type: "asc" }, { order: "asc" }],
        },
      },
    });
  } catch (error: unknown) {
    throw new Error(`Error al obtener la lección: ${toErrorMessage(error)}`);
  }
}

export async function getLessonSequence(): Promise<LessonSequenceItem[]> {
  try {
    const modules = await prisma.module.findMany({
      orderBy: { order: "asc" },
      select: {
        slug: true,
        title: true,
        lessons: {
          orderBy: { order: "asc" },
          select: {
            slug: true,
            title: true,
          },
        },
      },
    });

    return modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        moduleSlug: module.slug,
        moduleTitle: module.title,
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
      }))
    );
  } catch (error: unknown) {
    throw new Error(`Error al obtener la secuencia de lecciones: ${toErrorMessage(error)}`);
  }
}

export async function getExercisesByLessonId(lessonId: string) {
  try {
    return await prisma.exercise.findMany({
      where: { lessonId },
      orderBy: [{ type: "asc" }, { order: "asc" }],
    });
  } catch (error: unknown) {
    throw new Error(`Error al obtener los ejercicios: ${toErrorMessage(error)}`);
  }
}
