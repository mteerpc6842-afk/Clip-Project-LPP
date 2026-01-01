-- AlterTable
ALTER TABLE `LeaseCircuit` MODIFY `one_time_charges` VARCHAR(191) NULL,
    MODIFY `annual_recurring_charges` VARCHAR(191) NULL,
    MODIFY `gst` VARCHAR(191) NULL;
