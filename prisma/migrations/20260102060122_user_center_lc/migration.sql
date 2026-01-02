-- AlterTable
ALTER TABLE `LeaseCircuit` ADD COLUMN `user_center` VARCHAR(191) NULL,
    MODIFY `project_name` MEDIUMTEXT NOT NULL,
    MODIFY `from_location` MEDIUMTEXT NULL,
    MODIFY `to_location` MEDIUMTEXT NOT NULL;

-- AlterTable
ALTER TABLE `Product` MODIFY `project_name` MEDIUMTEXT NOT NULL;
