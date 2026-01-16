-- AlterTable
ALTER TABLE `LeaseCircuit` ADD COLUMN `file_name` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `Manpower` ADD COLUMN `file_name` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `Product` ADD COLUMN `file_name` VARCHAR(191) NULL,
    MODIFY `price` VARCHAR(191) NULL,
    MODIFY `gst` VARCHAR(191) NULL;
