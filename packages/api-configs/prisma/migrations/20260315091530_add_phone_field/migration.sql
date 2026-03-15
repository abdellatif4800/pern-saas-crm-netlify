/*
  Warnings:

  - You are about to drop the column `company` on the `Deal` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Deal` table. All the data in the column will be lost.
  - You are about to drop the column `company` on the `Lead` table. All the data in the column will be lost.
  - Added the required column `email` to the `Deal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Deal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Deal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Lead` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Deal" DROP COLUMN "company",
DROP COLUMN "title",
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "phone" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Lead" DROP COLUMN "company",
ADD COLUMN     "phone" INTEGER NOT NULL;
