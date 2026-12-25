CREATE TABLE `ride_points` (
	`ride_id` text NOT NULL,
	`seq` integer NOT NULL,
	`lat` real NOT NULL,
	`lng` real NOT NULL,
	`recorded_at` integer NOT NULL,
	`accuracy_m` real NOT NULL,
	`altitude_m` real,
	`speed_mps` real,
	PRIMARY KEY(`ride_id`, `seq`),
	FOREIGN KEY (`ride_id`) REFERENCES `rides`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `rides` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))) NOT NULL,
	`started_at` integer NOT NULL,
	`ended_at` integer,
	`distance_m` real DEFAULT 0 NOT NULL,
	`destination_lat` real,
	`destination_lng` real
);
