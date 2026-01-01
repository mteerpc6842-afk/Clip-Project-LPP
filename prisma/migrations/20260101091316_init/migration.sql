-- CreateTable
CREATE TABLE `Product` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `project_name` VARCHAR(191) NOT NULL,
    `purchase_date` DATETIME(3) NOT NULL,
    `vendor_name` VARCHAR(191) NULL,
    `item_name` MEDIUMTEXT NOT NULL,
    `make` VARCHAR(191) NULL,
    `model` VARCHAR(191) NULL,
    `category` VARCHAR(191) NULL,
    `price` DECIMAL(65, 30) NULL,
    `quantity` VARCHAR(191) NULL,
    `currency` VARCHAR(191) NULL,
    `gst` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Specification` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `specification` LONGTEXT NOT NULL,
    `product_id` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LeaseCircuit` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `currency` VARCHAR(191) NULL,
    `project_name` VARCHAR(191) NOT NULL,
    `date` DATETIME(3) NOT NULL,
    `vendor_name` VARCHAR(191) NULL,
    `from_location` VARCHAR(191) NULL,
    `to_location` VARCHAR(191) NOT NULL,
    `bandwidth` VARCHAR(191) NULL,
    `no_of_circuits` VARCHAR(191) NULL,
    `one_time_charges` DECIMAL(65, 30) NULL,
    `annual_recurring_charges` DECIMAL(65, 30) NULL,
    `gst` INTEGER NULL,
    `mode_of_tender` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LeaseCircuitSpecification` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `specification` LONGTEXT NOT NULL,
    `lease_circuit_id` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Specification` ADD CONSTRAINT `Specification_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LeaseCircuitSpecification` ADD CONSTRAINT `LeaseCircuitSpecification_lease_circuit_id_fkey` FOREIGN KEY (`lease_circuit_id`) REFERENCES `LeaseCircuit`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
