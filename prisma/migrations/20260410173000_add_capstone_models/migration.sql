-- CreateTable
CREATE TABLE "Capstone" (
    "id" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "brief" TEXT NOT NULL,
    "initialCode" TEXT NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'javascript',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Capstone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CapstoneAttempt" (
    "id" TEXT NOT NULL,
    "capstoneId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "totalScore" INTEGER NOT NULL,
    "passed" BOOLEAN NOT NULL DEFAULT false,
    "aiFeedback" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CapstoneAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Capstone_moduleId_key" ON "Capstone"("moduleId");

-- AddForeignKey
ALTER TABLE "Capstone" ADD CONSTRAINT "Capstone_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "Module"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CapstoneAttempt" ADD CONSTRAINT "CapstoneAttempt_capstoneId_fkey" FOREIGN KEY ("capstoneId") REFERENCES "Capstone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
