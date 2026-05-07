/**
 * Standalone script to seed Challenge table only.
 * Uses seedChallenges() which only does upserts — safe to run anytime.
 * Run with: npx tsx scripts/seed-challenges-only.ts
 */
import { PrismaClient } from '@prisma/client'
import { seedChallenges } from '../prisma/seeds/challenges'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding challenges...')
  await seedChallenges(prisma)
  console.log('Done!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
