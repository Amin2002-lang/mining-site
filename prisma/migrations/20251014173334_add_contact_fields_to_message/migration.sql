/*
  Warnings:

  - You are about to drop the column `content` on the `message` table. All the data in the column will be lost.
  - Added the required column `message` to the `Message` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `message` DROP COLUMN `content`,
    ADD COLUMN `company` VARCHAR(191) NULL,
    ADD COLUMN `contactReason` VARCHAR(191) NULL,
    ADD COLUMN `message` VARCHAR(191) NOT NULL,
    ADD COLUMN `phone` VARCHAR(191) NULL,
    ADD COLUMN `subject` VARCHAR(191) NULL;
