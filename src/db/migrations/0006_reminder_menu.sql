CREATE TABLE `reminder_foods` (
	`reminder_id` varchar(36) NOT NULL,
	`food_id` varchar(36) NOT NULL,
	CONSTRAINT `reminder_foods_reminder_id_food_id_pk` PRIMARY KEY(`reminder_id`,`food_id`)
);
--> statement-breakpoint
CREATE TABLE `reminder_recipes` (
	`reminder_id` varchar(36) NOT NULL,
	`recipe_id` varchar(36) NOT NULL,
	CONSTRAINT `reminder_recipes_reminder_id_recipe_id_pk` PRIMARY KEY(`reminder_id`,`recipe_id`)
);
--> statement-breakpoint
ALTER TABLE `reminder_foods` ADD CONSTRAINT `reminder_foods_reminder_id_reminders_id_fk` FOREIGN KEY (`reminder_id`) REFERENCES `reminders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `reminder_foods` ADD CONSTRAINT `reminder_foods_food_id_foods_id_fk` FOREIGN KEY (`food_id`) REFERENCES `foods`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `reminder_recipes` ADD CONSTRAINT `reminder_recipes_reminder_id_reminders_id_fk` FOREIGN KEY (`reminder_id`) REFERENCES `reminders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `reminder_recipes` ADD CONSTRAINT `reminder_recipes_recipe_id_recipes_id_fk` FOREIGN KEY (`recipe_id`) REFERENCES `recipes`(`id`) ON DELETE cascade ON UPDATE no action;