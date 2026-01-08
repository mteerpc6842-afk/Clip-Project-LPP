-- CreateTable
CREATE TABLE `Manpower` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `post` VARCHAR(191) NULL,
    `position` VARCHAR(191) NULL,
    `no_of_officials` VARCHAR(191) NULL,
    `salary` VARCHAR(191) NULL,
    `date` DATETIME(3) NULL,
    `tax` VARCHAR(191) NULL,
    `qualifications` MEDIUMTEXT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
