CREATE TABLE `tutor_owner` (
	`slot` integer PRIMARY KEY NOT NULL,
	`who` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `tutor_quota` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`who` text NOT NULL,
	`time` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `tutor_quota_time` ON `tutor_quota` (`time`);--> statement-breakpoint
CREATE INDEX `tutor_quota_person_time` ON `tutor_quota` (`who`,`time`);