/*
  Warnings:

  - You are about to drop the column `bioChecked` on the `Workflow` table. All the data in the column will be lost.
  - You are about to drop the column `contactsChecked` on the `Workflow` table. All the data in the column will be lost.
  - You are about to drop the column `emailChecked` on the `Workflow` table. All the data in the column will be lost.
  - You are about to drop the column `eventsChecked` on the `Workflow` table. All the data in the column will be lost.
  - You are about to drop the column `profileChecked` on the `Workflow` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Workflow" DROP COLUMN "bioChecked",
DROP COLUMN "contactsChecked",
DROP COLUMN "emailChecked",
DROP COLUMN "eventsChecked",
DROP COLUMN "profileChecked",
ADD COLUMN     "lastGeneratedAt" TIMESTAMP(3);
