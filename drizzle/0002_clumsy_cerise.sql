CREATE TABLE `radar_registrations` (
	`who` text PRIMARY KEY NOT NULL,
	`name` text,
	`email` text NOT NULL,
	`created` integer NOT NULL,
	`search` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `registration_order` ON `radar_registrations` (`created`,`who`);