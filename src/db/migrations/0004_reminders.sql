CREATE TABLE `reminders` (
	`id` varchar(36) NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`title` varchar(160) NOT NULL,
	`meal_type` enum('breakfast','lunch','dinner','snack','other') NOT NULL,
	`starts_at` timestamp(3) NOT NULL,
	`repeat_every` enum('none','daily','weekly','monthly') NOT NULL DEFAULT 'none',
	`alert_minutes` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reminders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `entries` MODIFY COLUMN `meal_type` enum('breakfast','lunch','dinner','snack','other') NOT NULL;--> statement-breakpoint
ALTER TABLE `reminders` ADD CONSTRAINT `reminders_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `reminders_user_start_idx` ON `reminders` (`user_id`,`starts_at`);