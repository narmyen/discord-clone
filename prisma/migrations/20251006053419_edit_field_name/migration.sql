/*
  Warnings:

  - You are about to drop the column `inviteCOde` on the `Server` table. All the data in the column will be lost.
  - Added the required column `inviteCode` to the `Server` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Server` DROP COLUMN `inviteCOde`,
    ADD COLUMN `inviteCode` TEXT NOT NULL;
