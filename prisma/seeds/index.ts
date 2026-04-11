import { seedCss } from "./css";
import { seedCapstones } from "./capstones";
import { seedChallenges } from "./challenges";
import { seedAuth } from "./auth";
import { seedDatabases } from "./databases";
import { seedGit } from "./git";
import { seedHtml } from "./html";
import { seedJs } from "./js";
import { seedJsAdvanced } from "./js-advanced";
import { seedNextjs } from "./nextjs";
import { seedNodejs } from "./nodejs";
import { seedReact } from "./react";
import { seedTerminal } from "./terminal";
import { seedTypescript } from "./typescript";

import { prisma } from "../../lib/prisma";

async function main(): Promise<void> {
  await prisma.capstoneAttempt.deleteMany();
  await prisma.challengeAttempt.deleteMany();
  await prisma.attempt.deleteMany();
  await prisma.reviewCard.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.capstone.deleteMany();
  await prisma.module.deleteMany();

  await seedHtml();
  await seedCss();
  await seedJs();
  await seedTerminal();
  await seedGit();
  await seedJsAdvanced();
  await seedTypescript();
  await seedReact();
  await seedNextjs();
  await seedNodejs();
  await seedDatabases();
  await seedAuth();
  await seedCapstones(prisma);
  await seedChallenges(prisma);

  const [modules, lessons, exercises, capstones, challenges] = await Promise.all([
    prisma.module.count(),
    prisma.lesson.count(),
    prisma.exercise.count(),
    prisma.capstone.count(),
    prisma.challenge.count(),
  ]);

  console.info(
    `Seed finished: ${modules} modules, ${lessons} lessons, ${exercises} exercises, ${capstones} capstones, ${challenges} challenges`
  );

  if (modules !== 12 || lessons !== 134 || exercises !== 402 || capstones !== 12 || challenges !== 108) {
    throw new Error(
      `Unexpected seed counts. Expected 12/134/402/12/108 and got ${modules}/${lessons}/${exercises}/${capstones}/${challenges}`
    );
  }
}

main().catch((error: unknown) => {
  console.error("Seed orchestrator failed", error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
});
