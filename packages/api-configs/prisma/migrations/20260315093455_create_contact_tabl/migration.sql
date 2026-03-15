/*
  Warnings:

  - You are about to drop the column `email` on the `Deal` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Deal` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Deal` table. All the data in the column will be lost.
  - The `stage` column on the `Deal` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Lead` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `contactId` to the `Deal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Deal` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "DealStage" AS ENUM ('DISCOVERY', 'PROPOSAL', 'NEGOTIATION', 'CLOSED_WON', 'CLOSED_LOST');

-- CreateEnum
CREATE TYPE "ContactStatus" AS ENUM ('LEAD', 'QUALIFIED', 'CUSTOMER', 'CHURNED');

-- DropForeignKey
ALTER TABLE "Lead" DROP CONSTRAINT "Lead_assignedToId_fkey";

-- AlterTable
ALTER TABLE "Deal" DROP COLUMN "email",
DROP COLUMN "name",
DROP COLUMN "phone",
ADD COLUMN     "contactId" TEXT NOT NULL,
ADD COLUMN     "title" TEXT NOT NULL,
DROP COLUMN "stage",
ADD COLUMN     "stage" "DealStage" NOT NULL DEFAULT 'DISCOVERY';

-- DropTable
DROP TABLE "Lead";

-- CreateTable
CREATE TABLE "Contact" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "status" "ContactStatus" NOT NULL DEFAULT 'LEAD',
    "score" INTEGER NOT NULL DEFAULT 0,
    "assignedToId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Contact_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Deal" ADD CONSTRAINT "Deal_contactId_fkey" FOREIGN KEY ("contactId") REFERENCES "Contact"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contact" ADD CONSTRAINT "Contact_assignedToId_fkey" FOREIGN KEY ("assignedToId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
