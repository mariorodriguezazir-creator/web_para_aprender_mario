import { getCapstonePassedSet } from "@/lib/data/capstone";
import { getModules, getProgress } from "@/lib/data/curriculum";
import { ModuleListClient } from "./module-list-client";

interface ModuleListServerProps {
  userId?: string;
}

export async function ModuleListServer({ userId }: ModuleListServerProps) {
  const modules = await getModules();
  const moduleIds = modules.map((module) => module.id);
  const [progress, capstonePassedSet] = await Promise.all([
    getProgress(modules, userId),
    userId ? getCapstonePassedSet(moduleIds, userId) : Promise.resolve(new Set<string>()),
  ]);

  // Shape the data for the client component — only what it needs
  // Module N is locked until module N-1's capstone is passed
  const moduleData = modules.map((module, index) => ({
    id: module.id,
    slug: module.slug,
    title: module.title,
    color: module.color,
    isLocked: index > 0 && !capstonePassedSet.has(modules[index - 1].id),
    lessons: module.lessons.map((lesson) => ({
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
    })),
  }));

  return (
    <ModuleListClient
      modules={moduleData}
      progress={progress}
      capstonePassedIds={[...capstonePassedSet]}
    />
  );
}
