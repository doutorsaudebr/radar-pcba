CREATE TABLE `radar_scores` (
	`who` text NOT NULL,
	`role` text NOT NULL,
	`ended` integer NOT NULL,
	`total` integer NOT NULL,
	`hits` integer NOT NULL,
	`blanks` integer NOT NULL,
	PRIMARY KEY(`who`, `role`, `ended`)
);
