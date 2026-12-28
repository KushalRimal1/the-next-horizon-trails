import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`site_settings_header_navigation_tabs_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_header_navigation_tabs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_tabs_items_order_idx\` ON \`site_settings_header_navigation_tabs_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_tabs_items_parent_id_idx\` ON \`site_settings_header_navigation_tabs_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_header_navigation_tabs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_header_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_tabs_order_idx\` ON \`site_settings_header_navigation_tabs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_tabs_parent_id_idx\` ON \`site_settings_header_navigation_tabs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_trip_detail_booking_trust_points\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_trip_detail_booking_trust_points_order_idx\` ON \`site_settings_trip_detail_booking_trust_points\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_trip_detail_booking_trust_points_parent_id_idx\` ON \`site_settings_trip_detail_booking_trust_points\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_header_navigation_tabs_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_header_navigation_tabs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_tabs_items_order_idx\` ON \`_site_settings_v_version_header_navigation_tabs_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_tabs_items_parent_id_idx\` ON \`_site_settings_v_version_header_navigation_tabs_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_header_navigation_tabs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_header_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_tabs_order_idx\` ON \`_site_settings_v_version_header_navigation_tabs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_tabs_parent_id_idx\` ON \`_site_settings_v_version_header_navigation_tabs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_trip_detail_booking_trust_points\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_trip_detail_booking_trust_points_order_idx\` ON \`_site_settings_v_version_trip_detail_booking_trust_points\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_trip_detail_booking_trust_points_parent_id_idx\` ON \`_site_settings_v_version_trip_detail_booking_trust_points\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`topline_enabled\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`topline_link_href\` text DEFAULT '/about/risk-free-booking';`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_topline_enabled\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_topline_link_href\` text DEFAULT '/about/risk-free-booking';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_booking_ribbon\` text DEFAULT 'Private & Group';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_booking_ribbon\` text DEFAULT 'Private & Group';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`site_settings_header_navigation_tabs_items\`;`)
  await db.run(sql`DROP TABLE \`site_settings_header_navigation_tabs\`;`)
  await db.run(sql`DROP TABLE \`site_settings_trip_detail_booking_trust_points\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_header_navigation_tabs_items\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_header_navigation_tabs\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_trip_detail_booking_trust_points\`;`)
  await db.run(sql`ALTER TABLE \`homepage\` DROP COLUMN \`topline_enabled\`;`)
  await db.run(sql`ALTER TABLE \`homepage\` DROP COLUMN \`topline_link_href\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` DROP COLUMN \`version_topline_enabled\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` DROP COLUMN \`version_topline_link_href\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_booking_ribbon\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_booking_ribbon\`;`)
}
