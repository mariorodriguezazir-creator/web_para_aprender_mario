-- Alter Exercise with optional preview fixture metadata.
ALTER TABLE "Exercise"
ADD COLUMN "previewFixtureHtml" TEXT,
ADD COLUMN "targetSelectors" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- Alter ReviewCard with mastery and rotation state. Defaults preserve existing SM-2 behavior.
ALTER TABLE "ReviewCard"
ADD COLUMN "dominated" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "dominatedAt" TIMESTAMP(3),
ADD COLUMN "successfulReviewStreak" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "lastReviewedExerciseId" TEXT,
ADD COLUMN "lastReviewQuality" INTEGER;

-- Existing cards with strong mature SM-2 history start as dominated without altering SM-2 fields.
UPDATE "ReviewCard"
SET
  "dominated" = true,
  "dominatedAt" = CURRENT_TIMESTAMP,
  "successfulReviewStreak" = "repetitions"
WHERE "repetitions" >= 5
  AND "easeFactor" >= 2.3;

-- Index used by the automatic review queue after dominated cards are excluded.
CREATE INDEX "ReviewCard_userId_dominated_nextReviewAt_idx" ON "ReviewCard"("userId", "dominated", "nextReviewAt");
