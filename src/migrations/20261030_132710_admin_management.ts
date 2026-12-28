import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`treks_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_pricing_group_prices_order_idx\` ON \`treks_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_pricing_group_prices_parent_id_idx\` ON \`treks_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_pricing_departures_order_idx\` ON \`treks_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_pricing_departures_parent_id_idx\` ON \`treks_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_gallery_locales_locale_parent_id_unique\` ON \`treks_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_gallery_locales_parent_id_idx\` ON \`treks_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_pricing_group_prices_order_idx\` ON \`_treks_v_version_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_pricing_group_prices_parent_id_idx\` ON \`_treks_v_version_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_pricing_departures_order_idx\` ON \`_treks_v_version_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_pricing_departures_parent_id_idx\` ON \`_treks_v_version_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_gallery_locales_locale_parent_id_unique\` ON \`_treks_v_version_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_gallery_locales_parent_id_idx\` ON \`_treks_v_version_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_pricing_group_prices_order_idx\` ON \`tours_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_pricing_group_prices_parent_id_idx\` ON \`tours_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_pricing_departures_order_idx\` ON \`tours_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_pricing_departures_parent_id_idx\` ON \`tours_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_gallery_locales_locale_parent_id_unique\` ON \`tours_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_gallery_locales_parent_id_idx\` ON \`tours_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_pricing_group_prices_order_idx\` ON \`_tours_v_version_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_pricing_group_prices_parent_id_idx\` ON \`_tours_v_version_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_pricing_departures_order_idx\` ON \`_tours_v_version_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_pricing_departures_parent_id_idx\` ON \`_tours_v_version_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_gallery_locales_locale_parent_id_unique\` ON \`_tours_v_version_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_gallery_locales_parent_id_idx\` ON \`_tours_v_version_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_pricing_group_prices_order_idx\` ON \`helicopter_tours_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_pricing_group_prices_parent_id_idx\` ON \`helicopter_tours_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_pricing_departures_order_idx\` ON \`helicopter_tours_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_pricing_departures_parent_id_idx\` ON \`helicopter_tours_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_gallery_locales_locale_parent_id_unique\` ON \`helicopter_tours_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_gallery_locales_parent_id_idx\` ON \`helicopter_tours_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_pricing_group_prices\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`min_people\` numeric,
  	\`max_people\` numeric,
  	\`price\` numeric,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_pricing_group_prices_order_idx\` ON \`_helicopter_tours_v_version_pricing_group_prices\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_pricing_group_prices_parent_id_idx\` ON \`_helicopter_tours_v_version_pricing_group_prices\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_pricing_departures\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`price\` numeric,
  	\`available_places\` numeric,
  	\`status\` text DEFAULT 'available',
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_pricing_departures_order_idx\` ON \`_helicopter_tours_v_version_pricing_departures\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_pricing_departures_parent_id_idx\` ON \`_helicopter_tours_v_version_pricing_departures\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_gallery_locales\` (
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_gallery\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_gallery_locales_locale_parent_id\` ON \`_helicopter_tours_v_version_gallery_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_gallery_locales_parent_id_idx\` ON \`_helicopter_tours_v_version_gallery_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`posts_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`tag\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`posts_tags_order_idx\` ON \`posts_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`posts_tags_parent_id_idx\` ON \`posts_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`posts_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`treks_id\` integer,
  	\`tours_id\` integer,
  	\`helicopter_tours_id\` integer,
  	\`posts_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`treks_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tours_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`helicopter_tours_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`posts_rels_order_idx\` ON \`posts_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_parent_idx\` ON \`posts_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_path_idx\` ON \`posts_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_treks_id_idx\` ON \`posts_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_tours_id_idx\` ON \`posts_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_helicopter_tours_id_idx\` ON \`posts_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_rels_posts_id_idx\` ON \`posts_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v_version_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`tag\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_posts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_posts_v_version_tags_order_idx\` ON \`_posts_v_version_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_tags_parent_id_idx\` ON \`_posts_v_version_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`treks_id\` integer,
  	\`tours_id\` integer,
  	\`helicopter_tours_id\` integer,
  	\`posts_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_posts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`treks_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tours_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`helicopter_tours_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_order_idx\` ON \`_posts_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_parent_idx\` ON \`_posts_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_path_idx\` ON \`_posts_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_treks_id_idx\` ON \`_posts_v_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_tours_id_idx\` ON \`_posts_v_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_helicopter_tours_id_idx\` ON \`_posts_v_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_rels_posts_id_idx\` ON \`_posts_v_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE TABLE \`activity\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`collection_name\` text NOT NULL,
  	\`document_id\` text NOT NULL,
  	\`operation\` text NOT NULL,
  	\`actor\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`activity_updated_at_idx\` ON \`activity\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`activity_created_at_idx\` ON \`activity\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`redirects\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`from\` text NOT NULL,
  	\`collection_name\` text NOT NULL,
  	\`document_id\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`redirects_from_idx\` ON \`redirects\` (\`from\`);`)
  await db.run(sql`CREATE INDEX \`redirects_updated_at_idx\` ON \`redirects\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`redirects_created_at_idx\` ON \`redirects\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`submission_limits\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`expires_at\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`submission_limits_key_idx\` ON \`submission_limits\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`submission_limits_expires_at_idx\` ON \`submission_limits\` (\`expires_at\`);`)
  await db.run(sql`CREATE INDEX \`submission_limits_updated_at_idx\` ON \`submission_limits\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`submission_limits_created_at_idx\` ON \`submission_limits\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`homepage_section_order\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`section\` text,
  	\`visible\` integer DEFAULT true,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_section_order_order_idx\` ON \`homepage_section_order\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_section_order_parent_id_idx\` ON \`homepage_section_order\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_section_order\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`section\` text,
  	\`visible\` integer DEFAULT true,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_section_order_order_idx\` ON \`_homepage_v_version_section_order\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_section_order_parent_id_idx\` ON \`_homepage_v_version_section_order\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_footer_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_footer_navigation_order_idx\` ON \`site_settings_footer_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_footer_navigation_parent_id_idx\` ON \`site_settings_footer_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_footer_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_navigation_order_idx\` ON \`_site_settings_v_version_footer_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_navigation_parent_id_idx\` ON \`_site_settings_v_version_footer_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`platform\` text NOT NULL,
  	\`url\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_social_order_idx\` ON \`_site_settings_v_version_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_social_parent_id_idx\` ON \`_site_settings_v_version_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_registration\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`detail\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_registration_order_idx\` ON \`_site_settings_v_version_registration\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_registration_parent_id_idx\` ON \`_site_settings_v_version_registration\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_company_name\` text DEFAULT 'The Next Horizon' NOT NULL,
  	\`version_logo_id\` integer,
  	\`version_contact_is_placeholder\` integer DEFAULT true,
  	\`version_contact_email\` text NOT NULL,
  	\`version_contact_phone\` text,
  	\`version_contact_whatsapp\` text,
  	\`version_contact_map_url\` text,
  	\`version_default_seo_image_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`version_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_version_logo_idx\` ON \`_site_settings_v\` (\`version_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_default_seo_version_default_seo_idx\` ON \`_site_settings_v\` (\`version_default_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_created_at_idx\` ON \`_site_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_updated_at_idx\` ON \`_site_settings_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_locales\` (
  	\`version_footer_text\` text,
  	\`version_tagline\` text,
  	\`version_logo_subline\` text DEFAULT 'Travel · Tours · Trekking',
  	\`version_contact_address\` text,
  	\`version_contact_office_hours\` text,
  	\`version_default_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_locales_locale_parent_id_unique\` ON \`_site_settings_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_locales_parent_id_idx\` ON \`_site_settings_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`pages_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_rels_order_idx\` ON \`_site_settings_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_rels_parent_idx\` ON \`_site_settings_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_rels_path_idx\` ON \`_site_settings_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_rels_pages_id_idx\` ON \`_site_settings_v_rels\` (\`pages_id\`);`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`region\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`transportation\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`treks\` ADD \`deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`treks_route_map_idx\` ON \`treks\` (\`route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_deleted_at_idx\` ON \`treks\` (\`deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_region\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_transportation\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_route_map_idx\` ON \`_treks_v\` (\`version_route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_deleted_at_idx\` ON \`_treks_v\` (\`version_deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`region\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`transportation\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`tours_route_map_idx\` ON \`tours\` (\`route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_deleted_at_idx\` ON \`tours\` (\`deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_region\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_transportation\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_route_map_idx\` ON \`_tours_v\` (\`version_route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_deleted_at_idx\` ON \`_tours_v\` (\`version_deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`region\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`transportation\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_route_map_idx\` ON \`helicopter_tours\` (\`route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_deleted_at_idx\` ON \`helicopter_tours\` (\`deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_region\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_activity_category\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_starting_point\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_ending_point\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_transportation\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_route_map_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_pricing_currency\` text DEFAULT 'USD';`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_pricing_basis\` text DEFAULT 'person';`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_pricing_discount_percent\` numeric;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_route_map_idx\` ON \`_helicopter_tours_v\` (\`version_route_map_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_deleted_at_idx\` ON \`_helicopter_tours_v\` (\`version_deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`destinations\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD \`archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD \`deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`posts_deleted_at_idx\` ON \`posts\` (\`deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD \`version_archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD \`version_updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD \`version_deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_deleted_at_idx\` ON \`_posts_v\` (\`version_deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`faqs\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`reviews\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`pages\` ADD \`deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`pages_deleted_at_idx\` ON \`pages\` (\`deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_archived\` integer DEFAULT false;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` ADD \`version_deleted_at\` text;`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_deleted_at_idx\` ON \`_pages_v\` (\`version_deleted_at\`);`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`inquiries\` ADD \`updated_by\` text;`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`activity_id\` integer REFERENCES activity(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`redirects_id\` integer REFERENCES redirects(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`submission_limits_id\` integer REFERENCES submission_limits(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_activity_id_idx\` ON \`payload_locked_documents_rels\` (\`activity_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_redirects_id_idx\` ON \`payload_locked_documents_rels\` (\`redirects_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_submission_limits_id_idx\` ON \`payload_locked_documents_rels\` (\`submission_limits_id\`);`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`hero_primary_href\` text;`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`hero_secondary_href\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_hero_primary_href\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_hero_secondary_href\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` ADD \`footer_text\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`treks_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`treks_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`treks_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`tours_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`tours_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_pricing_group_prices\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_pricing_departures\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_gallery_locales\`;`)
  await db.run(sql`DROP TABLE \`posts_tags\`;`)
  await db.run(sql`DROP TABLE \`posts_rels\`;`)
  await db.run(sql`DROP TABLE \`_posts_v_version_tags\`;`)
  await db.run(sql`DROP TABLE \`_posts_v_rels\`;`)
  await db.run(sql`DROP TABLE \`activity\`;`)
  await db.run(sql`DROP TABLE \`redirects\`;`)
  await db.run(sql`DROP TABLE \`submission_limits\`;`)
  await db.run(sql`DROP TABLE \`homepage_section_order\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_section_order\`;`)
  await db.run(sql`DROP TABLE \`site_settings_footer_navigation\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_footer_navigation\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_social\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_registration\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_treks\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`destination_id\` integer,
  	\`hero_image_id\` integer,
  	\`duration_days\` numeric,
  	\`difficulty\` text,
  	\`max_altitude\` numeric,
  	\`pricing_price_from\` numeric,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`slug\` text,
  	\`content_status\` text DEFAULT 'placeholder',
  	\`featured\` integer DEFAULT false,
  	\`sort_order\` numeric DEFAULT 100,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_treks\`("id", "destination_id", "hero_image_id", "duration_days", "difficulty", "max_altitude", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "updated_at", "created_at", "_status") SELECT "id", "destination_id", "hero_image_id", "duration_days", "difficulty", "max_altitude", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "updated_at", "created_at", "_status" FROM \`treks\`;`)
  await db.run(sql`DROP TABLE \`treks\`;`)
  await db.run(sql`ALTER TABLE \`__new_treks\` RENAME TO \`treks\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`treks_destination_idx\` ON \`treks\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_hero_image_idx\` ON \`treks\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_seo_seo_og_image_idx\` ON \`treks\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_slug_idx\` ON \`treks\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`treks_updated_at_idx\` ON \`treks\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`treks_created_at_idx\` ON \`treks\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`treks__status_idx\` ON \`treks\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`__new__treks_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_destination_id\` integer,
  	\`version_hero_image_id\` integer,
  	\`version_duration_days\` numeric,
  	\`version_difficulty\` text,
  	\`version_max_altitude\` numeric,
  	\`version_pricing_price_from\` numeric,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version_slug\` text,
  	\`version_content_status\` text DEFAULT 'placeholder',
  	\`version_featured\` integer DEFAULT false,
  	\`version_sort_order\` numeric DEFAULT 100,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__treks_v\`("id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_difficulty", "version_max_altitude", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave") SELECT "id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_difficulty", "version_max_altitude", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave" FROM \`_treks_v\`;`)
  await db.run(sql`DROP TABLE \`_treks_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__treks_v\` RENAME TO \`_treks_v\`;`)
  await db.run(sql`CREATE INDEX \`_treks_v_parent_idx\` ON \`_treks_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_destination_idx\` ON \`_treks_v\` (\`version_destination_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_hero_image_idx\` ON \`_treks_v\` (\`version_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_seo_version_seo_og_image_idx\` ON \`_treks_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_slug_idx\` ON \`_treks_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_updated_at_idx\` ON \`_treks_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version_created_at_idx\` ON \`_treks_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_version__status_idx\` ON \`_treks_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_created_at_idx\` ON \`_treks_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_updated_at_idx\` ON \`_treks_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_snapshot_idx\` ON \`_treks_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_published_locale_idx\` ON \`_treks_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_latest_idx\` ON \`_treks_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_autosave_idx\` ON \`_treks_v\` (\`autosave\`);`)
  await db.run(sql`CREATE TABLE \`__new_tours\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`destination_id\` integer,
  	\`hero_image_id\` integer,
  	\`duration_days\` numeric,
  	\`difficulty\` text,
  	\`max_altitude\` numeric,
  	\`pricing_price_from\` numeric,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`slug\` text,
  	\`content_status\` text DEFAULT 'placeholder',
  	\`featured\` integer DEFAULT false,
  	\`sort_order\` numeric DEFAULT 100,
  	\`travel_style\` text DEFAULT 'cultural',
  	\`tour_format\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_tours\`("id", "destination_id", "hero_image_id", "duration_days", "difficulty", "max_altitude", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "travel_style", "tour_format", "updated_at", "created_at", "_status") SELECT "id", "destination_id", "hero_image_id", "duration_days", "difficulty", "max_altitude", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "travel_style", "tour_format", "updated_at", "created_at", "_status" FROM \`tours\`;`)
  await db.run(sql`DROP TABLE \`tours\`;`)
  await db.run(sql`ALTER TABLE \`__new_tours\` RENAME TO \`tours\`;`)
  await db.run(sql`CREATE INDEX \`tours_destination_idx\` ON \`tours\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_hero_image_idx\` ON \`tours\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_seo_seo_og_image_idx\` ON \`tours\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_slug_idx\` ON \`tours\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`tours_updated_at_idx\` ON \`tours\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`tours_created_at_idx\` ON \`tours\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`tours__status_idx\` ON \`tours\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`__new__tours_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_destination_id\` integer,
  	\`version_hero_image_id\` integer,
  	\`version_duration_days\` numeric,
  	\`version_difficulty\` text,
  	\`version_max_altitude\` numeric,
  	\`version_pricing_price_from\` numeric,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version_slug\` text,
  	\`version_content_status\` text DEFAULT 'placeholder',
  	\`version_featured\` integer DEFAULT false,
  	\`version_sort_order\` numeric DEFAULT 100,
  	\`version_travel_style\` text DEFAULT 'cultural',
  	\`version_tour_format\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__tours_v\`("id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_difficulty", "version_max_altitude", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_travel_style", "version_tour_format", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave") SELECT "id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_difficulty", "version_max_altitude", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_travel_style", "version_tour_format", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave" FROM \`_tours_v\`;`)
  await db.run(sql`DROP TABLE \`_tours_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__tours_v\` RENAME TO \`_tours_v\`;`)
  await db.run(sql`CREATE INDEX \`_tours_v_parent_idx\` ON \`_tours_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_destination_idx\` ON \`_tours_v\` (\`version_destination_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_hero_image_idx\` ON \`_tours_v\` (\`version_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_seo_version_seo_og_image_idx\` ON \`_tours_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_slug_idx\` ON \`_tours_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_updated_at_idx\` ON \`_tours_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version_created_at_idx\` ON \`_tours_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_version__status_idx\` ON \`_tours_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_created_at_idx\` ON \`_tours_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_updated_at_idx\` ON \`_tours_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_snapshot_idx\` ON \`_tours_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_published_locale_idx\` ON \`_tours_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_latest_idx\` ON \`_tours_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_autosave_idx\` ON \`_tours_v\` (\`autosave\`);`)
  await db.run(sql`CREATE TABLE \`__new_helicopter_tours\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`destination_id\` integer,
  	\`hero_image_id\` integer,
  	\`duration_days\` numeric DEFAULT 1,
  	\`operator_verified\` integer DEFAULT false,
  	\`operator_name\` text,
  	\`pricing_price_from\` numeric,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`slug\` text,
  	\`content_status\` text DEFAULT 'placeholder',
  	\`featured\` integer DEFAULT false,
  	\`sort_order\` numeric DEFAULT 100,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_helicopter_tours\`("id", "destination_id", "hero_image_id", "duration_days", "operator_verified", "operator_name", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "updated_at", "created_at", "_status") SELECT "id", "destination_id", "hero_image_id", "duration_days", "operator_verified", "operator_name", "pricing_price_from", "seo_og_image_id", "seo_no_index", "slug", "content_status", "featured", "sort_order", "updated_at", "created_at", "_status" FROM \`helicopter_tours\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours\`;`)
  await db.run(sql`ALTER TABLE \`__new_helicopter_tours\` RENAME TO \`helicopter_tours\`;`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_destination_idx\` ON \`helicopter_tours\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_hero_image_idx\` ON \`helicopter_tours\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_seo_seo_og_image_idx\` ON \`helicopter_tours\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_slug_idx\` ON \`helicopter_tours\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_updated_at_idx\` ON \`helicopter_tours\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_created_at_idx\` ON \`helicopter_tours\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours__status_idx\` ON \`helicopter_tours\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`__new__helicopter_tours_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_destination_id\` integer,
  	\`version_hero_image_id\` integer,
  	\`version_duration_days\` numeric DEFAULT 1,
  	\`version_operator_verified\` integer DEFAULT false,
  	\`version_operator_name\` text,
  	\`version_pricing_price_from\` numeric,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version_slug\` text,
  	\`version_content_status\` text DEFAULT 'placeholder',
  	\`version_featured\` integer DEFAULT false,
  	\`version_sort_order\` numeric DEFAULT 100,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_destination_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__helicopter_tours_v\`("id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_operator_verified", "version_operator_name", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave") SELECT "id", "parent_id", "version_destination_id", "version_hero_image_id", "version_duration_days", "version_operator_verified", "version_operator_name", "version_pricing_price_from", "version_seo_og_image_id", "version_seo_no_index", "version_slug", "version_content_status", "version_featured", "version_sort_order", "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "snapshot", "published_locale", "latest", "autosave" FROM \`_helicopter_tours_v\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__helicopter_tours_v\` RENAME TO \`_helicopter_tours_v\`;`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_parent_idx\` ON \`_helicopter_tours_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_destination_idx\` ON \`_helicopter_tours_v\` (\`version_destination_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_hero_image_idx\` ON \`_helicopter_tours_v\` (\`version_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_seo_version_seo_og_image_idx\` ON \`_helicopter_tours_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_slug_idx\` ON \`_helicopter_tours_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_updated_at_idx\` ON \`_helicopter_tours_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version_created_at_idx\` ON \`_helicopter_tours_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_version__status_idx\` ON \`_helicopter_tours_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_created_at_idx\` ON \`_helicopter_tours_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_updated_at_idx\` ON \`_helicopter_tours_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_snapshot_idx\` ON \`_helicopter_tours_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_published_locale_idx\` ON \`_helicopter_tours_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_latest_idx\` ON \`_helicopter_tours_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_autosave_idx\` ON \`_helicopter_tours_v\` (\`autosave\`);`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`treks_id\` integer,
  	\`tours_id\` integer,
  	\`helicopter_tours_id\` integer,
  	\`destinations_id\` integer,
  	\`posts_id\` integer,
  	\`faqs_id\` integer,
  	\`reviews_id\` integer,
  	\`pages_id\` integer,
  	\`media_id\` integer,
  	\`inquiries_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`treks_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tours_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`helicopter_tours_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`destinations_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`reviews_id\`) REFERENCES \`reviews\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`inquiries_id\`) REFERENCES \`inquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "destinations_id", "posts_id", "faqs_id", "reviews_id", "pages_id", "media_id", "inquiries_id", "users_id") SELECT "id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "destinations_id", "posts_id", "faqs_id", "reviews_id", "pages_id", "media_id", "inquiries_id", "users_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_treks_id_idx\` ON \`payload_locked_documents_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_tours_id_idx\` ON \`payload_locked_documents_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_helicopter_tours_id_idx\` ON \`payload_locked_documents_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_destinations_id_idx\` ON \`payload_locked_documents_rels\` (\`destinations_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_faqs_id_idx\` ON \`payload_locked_documents_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_reviews_id_idx\` ON \`payload_locked_documents_rels\` (\`reviews_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_inquiries_id_idx\` ON \`payload_locked_documents_rels\` (\`inquiries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`DROP INDEX \`posts_deleted_at_idx\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`archived\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`deleted_at\`;`)
  await db.run(sql`DROP INDEX \`_posts_v_version_version_deleted_at_idx\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_archived\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_updated_by\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_deleted_at\`;`)
  await db.run(sql`DROP INDEX \`pages_deleted_at_idx\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`archived\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`pages\` DROP COLUMN \`deleted_at\`;`)
  await db.run(sql`DROP INDEX \`_pages_v_version_version_deleted_at_idx\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_archived\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_updated_by\`;`)
  await db.run(sql`ALTER TABLE \`_pages_v\` DROP COLUMN \`version_deleted_at\`;`)
  await db.run(sql`ALTER TABLE \`destinations\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`faqs\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`reviews\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`inquiries\` DROP COLUMN \`updated_by\`;`)
  await db.run(sql`ALTER TABLE \`homepage\` DROP COLUMN \`hero_primary_href\`;`)
  await db.run(sql`ALTER TABLE \`homepage\` DROP COLUMN \`hero_secondary_href\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` DROP COLUMN \`version_hero_primary_href\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` DROP COLUMN \`version_hero_secondary_href\`;`)
  await db.run(sql`ALTER TABLE \`site_settings_locales\` DROP COLUMN \`footer_text\`;`)
}
