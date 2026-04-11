-- Drop old incomplete BlockEvent
DROP TABLE IF EXISTS "BlockEvent";

-- Create new BlockEvent with proper fields
CREATE TABLE "BlockEvent" (
  "id"          TEXT NOT NULL DEFAULT gen_random_uuid()::text,
  "userId"      TEXT NOT NULL,
  "challengeId" TEXT,
  "capstoneId"  TEXT,
  "unlocksAt"   TIMESTAMP(3) NOT NULL,
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "BlockEvent_pkey" PRIMARY KEY ("id")
);

-- Unique constraints (one block per user+challenge, one per user+capstone)
CREATE UNIQUE INDEX "BlockEvent_userId_challengeId_key" ON "BlockEvent"("userId", "challengeId") WHERE "challengeId" IS NOT NULL;
CREATE UNIQUE INDEX "BlockEvent_userId_capstoneId_key" ON "BlockEvent"("userId", "capstoneId") WHERE "capstoneId" IS NOT NULL;

-- Index for fast lookups
CREATE INDEX "BlockEvent_userId_idx" ON "BlockEvent"("userId");
