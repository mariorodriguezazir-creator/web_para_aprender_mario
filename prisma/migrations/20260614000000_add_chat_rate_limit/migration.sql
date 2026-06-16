-- CreateTable
CREATE TABLE "ChatRateLimit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ChatRateLimit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ChatRateLimit_userId_createdAt_idx" ON "ChatRateLimit"("userId", "createdAt");
