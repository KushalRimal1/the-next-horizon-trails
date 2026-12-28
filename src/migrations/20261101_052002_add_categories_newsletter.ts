import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`treks_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_badges_order_idx\` ON \`treks_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`treks_badges_parent_idx\` ON \`treks_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_rels_order_idx\` ON \`treks_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`treks_rels_parent_idx\` ON \`treks_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_rels_path_idx\` ON \`treks_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`treks_rels_trip_categories_id_idx\` ON \`treks_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_badges_order_idx\` ON \`_treks_v_version_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_badges_parent_idx\` ON \`_treks_v_version_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_rels_order_idx\` ON \`_treks_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_rels_parent_idx\` ON \`_treks_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_rels_path_idx\` ON \`_treks_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_rels_trip_categories_id_idx\` ON \`_treks_v_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_badges_order_idx\` ON \`tours_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tours_badges_parent_idx\` ON \`tours_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_rels_order_idx\` ON \`tours_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tours_rels_parent_idx\` ON \`tours_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_rels_path_idx\` ON \`tours_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`tours_rels_trip_categories_id_idx\` ON \`tours_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_badges_order_idx\` ON \`_tours_v_version_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_badges_parent_idx\` ON \`_tours_v_version_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_rels_order_idx\` ON \`_tours_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_rels_parent_idx\` ON \`_tours_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_rels_path_idx\` ON \`_tours_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_rels_trip_categories_id_idx\` ON \`_tours_v_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_badges_order_idx\` ON \`helicopter_tours_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_badges_parent_idx\` ON \`helicopter_tours_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_rels_order_idx\` ON \`helicopter_tours_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_rels_parent_idx\` ON \`helicopter_tours_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_rels_path_idx\` ON \`helicopter_tours_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_rels_trip_categories_id_idx\` ON \`helicopter_tours_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_badges\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_badges_order_idx\` ON \`_helicopter_tours_v_version_badges\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_badges_parent_idx\` ON \`_helicopter_tours_v_version_badges\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`trip_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`trip_categories_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_rels_order_idx\` ON \`_helicopter_tours_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_rels_parent_idx\` ON \`_helicopter_tours_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_rels_path_idx\` ON \`_helicopter_tours_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_rels_trip_categories_id_idx\` ON \`_helicopter_tours_v_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`trip_categories_highlights_order_idx\` ON \`trip_categories_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_highlights_parent_id_idx\` ON \`trip_categories_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_highlights_locales\` (
  	\`text\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`trip_categories_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`trip_categories_highlights_locales_locale_parent_id_unique\` ON \`trip_categories_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_highlights_locales_parent_id_idx\` ON \`trip_categories_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`trip_categories_faqs_order_idx\` ON \`trip_categories_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_faqs_parent_id_idx\` ON \`trip_categories_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_faqs_locales\` (
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`trip_categories_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`trip_categories_faqs_locales_locale_parent_id_unique\` ON \`trip_categories_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_faqs_locales_parent_id_idx\` ON \`trip_categories_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`slug\` text NOT NULL,
  	\`card_image_id\` integer NOT NULL,
  	\`hero_image_id\` integer,
  	\`kind\` text DEFAULT 'collection' NOT NULL,
  	\`nav_group\` text DEFAULT 'explore' NOT NULL,
  	\`icon\` text,
  	\`featured\` integer DEFAULT false,
  	\`show_in_nav\` integer DEFAULT true,
  	\`show_on_homepage\` integer DEFAULT true,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`sort_order\` numeric DEFAULT 100,
  	\`updated_by\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`card_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`trip_categories_slug_idx\` ON \`trip_categories\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_card_image_idx\` ON \`trip_categories\` (\`card_image_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_hero_image_idx\` ON \`trip_categories\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_seo_seo_og_image_idx\` ON \`trip_categories\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_updated_at_idx\` ON \`trip_categories\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_created_at_idx\` ON \`trip_categories\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_locales\` (
  	\`name\` text NOT NULL,
  	\`tagline\` text NOT NULL,
  	\`intro\` text,
  	\`description\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`trip_categories_locales_locale_parent_id_unique\` ON \`trip_categories_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_locales_parent_id_idx\` ON \`trip_categories_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`trip_categories_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`destinations_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`trip_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`destinations_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`trip_categories_rels_order_idx\` ON \`trip_categories_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_rels_parent_idx\` ON \`trip_categories_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_rels_path_idx\` ON \`trip_categories_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`trip_categories_rels_destinations_id_idx\` ON \`trip_categories_rels\` (\`destinations_id\`);`)
  await db.run(sql`CREATE TABLE \`subscribers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`email\` text NOT NULL,
  	\`name\` text,
  	\`status\` text DEFAULT 'subscribed' NOT NULL,
  	\`source\` text,
  	\`source_page\` text,
  	\`notes\` text,
  	\`updated_by\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`subscribers_email_idx\` ON \`subscribers\` (\`email\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_updated_at_idx\` ON \`subscribers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_created_at_idx\` ON \`subscribers\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`homepage_about_points\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_about_points_order_idx\` ON \`homepage_about_points\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_about_points_parent_id_idx\` ON \`homepage_about_points\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_about_points_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage_about_points\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`homepage_about_points_locales_locale_parent_id_unique\` ON \`homepage_about_points_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_about_points_locales_parent_id_idx\` ON \`homepage_about_points_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_partners_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`image_id\` integer,
  	\`url\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_partners_items_order_idx\` ON \`homepage_partners_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_partners_items_parent_id_idx\` ON \`homepage_partners_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_partners_items_image_idx\` ON \`homepage_partners_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_about_points\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_about_points_order_idx\` ON \`_homepage_v_version_about_points\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_about_points_parent_id_idx\` ON \`_homepage_v_version_about_points\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_about_points_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v_version_about_points\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_homepage_v_version_about_points_locales_locale_parent_id_un\` ON \`_homepage_v_version_about_points_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_about_points_locales_parent_id_idx\` ON \`_homepage_v_version_about_points_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_partners_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`image_id\` integer,
  	\`url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_partners_items_order_idx\` ON \`_homepage_v_version_partners_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_partners_items_parent_id_idx\` ON \`_homepage_v_version_partners_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_partners_items_image_idx\` ON \`_homepage_v_version_partners_items\` (\`image_id\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`trip_categories_id\` integer REFERENCES trip_categories(id);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`subscribers_id\` integer REFERENCES subscribers(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_trip_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_subscribers_id_idx\` ON \`payload_locked_documents_rels\` (\`subscribers_id\`);`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`luxury_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`about_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`homepage\` ADD \`about_button_href\` text;`)
  await db.run(sql`CREATE INDEX \`homepage_luxury_luxury_image_idx\` ON \`homepage\` (\`luxury_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_about_about_image_idx\` ON \`homepage\` (\`about_image_id\`);`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`categories_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`categories_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`categories_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`bestsellers_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`bestsellers_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`bestsellers_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`experiences_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`experiences_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`experiences_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`luxury_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`luxury_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`luxury_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`luxury_note_title\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`luxury_note_text\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`about_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`about_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`about_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`about_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`testimonials_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`testimonials_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`testimonials_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`newsletter_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`newsletter_text\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`newsletter_note\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`newsletter_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`partners_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`partners_heading\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` ADD \`partners_intro\` text;`)
  await db.run(sql`ALTER TABLE \`homepage_rels\` ADD \`trip_categories_id\` integer REFERENCES trip_categories(id);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_trip_categories_id_idx\` ON \`homepage_rels\` (\`trip_categories_id\`);`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_luxury_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_about_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`_homepage_v\` ADD \`version_about_button_href\` text;`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_luxury_version_luxury_image_idx\` ON \`_homepage_v\` (\`version_luxury_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_about_version_about_image_idx\` ON \`_homepage_v\` (\`version_about_image_id\`);`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_categories_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_categories_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_categories_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_bestsellers_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_bestsellers_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_bestsellers_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_experiences_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_experiences_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_experiences_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_luxury_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_luxury_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_luxury_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_luxury_note_title\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_luxury_note_text\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_about_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_about_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_about_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_about_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_testimonials_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_testimonials_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_testimonials_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_newsletter_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_newsletter_text\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_newsletter_note\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_newsletter_button_label\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_partners_kicker\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_partners_heading\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` ADD \`version_partners_intro\` text;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_rels\` ADD \`trip_categories_id\` integer REFERENCES trip_categories(id);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_trip_categories_id_idx\` ON \`_homepage_v_rels\` (\`trip_categories_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`treks_badges\`;`)
  await db.run(sql`DROP TABLE \`treks_rels\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_badges\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_rels\`;`)
  await db.run(sql`DROP TABLE \`tours_badges\`;`)
  await db.run(sql`DROP TABLE \`tours_rels\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_badges\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_rels\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_badges\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_rels\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_badges\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_rels\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_highlights\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_faqs\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`trip_categories\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_locales\`;`)
  await db.run(sql`DROP TABLE \`trip_categories_rels\`;`)
  await db.run(sql`DROP TABLE \`subscribers\`;`)
  await db.run(sql`DROP TABLE \`homepage_about_points\`;`)
  await db.run(sql`DROP TABLE \`homepage_about_points_locales\`;`)
  await db.run(sql`DROP TABLE \`homepage_partners_items\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_about_points\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_about_points_locales\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_partners_items\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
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
  	\`activity_id\` integer,
  	\`redirects_id\` integer,
  	\`submission_limits_id\` integer,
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
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`activity_id\`) REFERENCES \`activity\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`redirects_id\`) REFERENCES \`redirects\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`submission_limits_id\`) REFERENCES \`submission_limits\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "destinations_id", "posts_id", "faqs_id", "reviews_id", "pages_id", "media_id", "inquiries_id", "users_id", "activity_id", "redirects_id", "submission_limits_id") SELECT "id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "destinations_id", "posts_id", "faqs_id", "reviews_id", "pages_id", "media_id", "inquiries_id", "users_id", "activity_id", "redirects_id", "submission_limits_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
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
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_activity_id_idx\` ON \`payload_locked_documents_rels\` (\`activity_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_redirects_id_idx\` ON \`payload_locked_documents_rels\` (\`redirects_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_submission_limits_id_idx\` ON \`payload_locked_documents_rels\` (\`submission_limits_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_homepage\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_image_id\` integer,
  	\`hero_primary_href\` text,
  	\`hero_secondary_href\` text,
  	\`heli_image_id\` integer,
  	\`trust_image_id\` integer,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`heli_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`trust_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_homepage\`("id", "hero_image_id", "hero_primary_href", "hero_secondary_href", "heli_image_id", "trust_image_id", "seo_og_image_id", "seo_no_index", "_status", "updated_at", "created_at") SELECT "id", "hero_image_id", "hero_primary_href", "hero_secondary_href", "heli_image_id", "trust_image_id", "seo_og_image_id", "seo_no_index", "_status", "updated_at", "created_at" FROM \`homepage\`;`)
  await db.run(sql`DROP TABLE \`homepage\`;`)
  await db.run(sql`ALTER TABLE \`__new_homepage\` RENAME TO \`homepage\`;`)
  await db.run(sql`CREATE INDEX \`homepage_hero_hero_image_idx\` ON \`homepage\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_heli_heli_image_idx\` ON \`homepage\` (\`heli_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_trust_trust_image_idx\` ON \`homepage\` (\`trust_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_seo_seo_og_image_idx\` ON \`homepage\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage__status_idx\` ON \`homepage\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`__new_homepage_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`treks_id\` integer,
  	\`tours_id\` integer,
  	\`helicopter_tours_id\` integer,
  	\`faqs_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`treks_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tours_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`helicopter_tours_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_homepage_rels\`("id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "faqs_id") SELECT "id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "faqs_id" FROM \`homepage_rels\`;`)
  await db.run(sql`DROP TABLE \`homepage_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_homepage_rels\` RENAME TO \`homepage_rels\`;`)
  await db.run(sql`CREATE INDEX \`homepage_rels_order_idx\` ON \`homepage_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_parent_idx\` ON \`homepage_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_path_idx\` ON \`homepage_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_treks_id_idx\` ON \`homepage_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_tours_id_idx\` ON \`homepage_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_helicopter_tours_id_idx\` ON \`homepage_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_faqs_id_idx\` ON \`homepage_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`__new__homepage_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_image_id\` integer,
  	\`version_hero_primary_href\` text,
  	\`version_hero_secondary_href\` text,
  	\`version_heli_image_id\` integer,
  	\`version_trust_image_id\` integer,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	FOREIGN KEY (\`version_hero_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_heli_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_trust_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__homepage_v\`("id", "version_hero_image_id", "version_hero_primary_href", "version_hero_secondary_href", "version_heli_image_id", "version_trust_image_id", "version_seo_og_image_id", "version_seo_no_index", "version__status", "version_updated_at", "version_created_at", "created_at", "updated_at", "snapshot", "published_locale", "latest") SELECT "id", "version_hero_image_id", "version_hero_primary_href", "version_hero_secondary_href", "version_heli_image_id", "version_trust_image_id", "version_seo_og_image_id", "version_seo_no_index", "version__status", "version_updated_at", "version_created_at", "created_at", "updated_at", "snapshot", "published_locale", "latest" FROM \`_homepage_v\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__homepage_v\` RENAME TO \`_homepage_v\`;`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_hero_version_hero_image_idx\` ON \`_homepage_v\` (\`version_hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_heli_version_heli_image_idx\` ON \`_homepage_v\` (\`version_heli_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_trust_version_trust_image_idx\` ON \`_homepage_v\` (\`version_trust_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_seo_version_seo_og_image_idx\` ON \`_homepage_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_version__status_idx\` ON \`_homepage_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_created_at_idx\` ON \`_homepage_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_updated_at_idx\` ON \`_homepage_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_snapshot_idx\` ON \`_homepage_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_published_locale_idx\` ON \`_homepage_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_latest_idx\` ON \`_homepage_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`__new__homepage_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`treks_id\` integer,
  	\`tours_id\` integer,
  	\`helicopter_tours_id\` integer,
  	\`faqs_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`treks_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`tours_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`helicopter_tours_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`faqs_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new__homepage_v_rels\`("id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "faqs_id") SELECT "id", "order", "parent_id", "path", "treks_id", "tours_id", "helicopter_tours_id", "faqs_id" FROM \`_homepage_v_rels\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new__homepage_v_rels\` RENAME TO \`_homepage_v_rels\`;`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_order_idx\` ON \`_homepage_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_parent_idx\` ON \`_homepage_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_path_idx\` ON \`_homepage_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_treks_id_idx\` ON \`_homepage_v_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_tours_id_idx\` ON \`_homepage_v_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_helicopter_tours_id_idx\` ON \`_homepage_v_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_faqs_id_idx\` ON \`_homepage_v_rels\` (\`faqs_id\`);`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`categories_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`categories_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`categories_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`bestsellers_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`bestsellers_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`bestsellers_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`experiences_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`experiences_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`experiences_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`luxury_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`luxury_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`luxury_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`luxury_note_title\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`luxury_note_text\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`about_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`about_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`about_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`about_button_label\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`testimonials_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`testimonials_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`testimonials_intro\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`newsletter_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`newsletter_text\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`newsletter_note\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`newsletter_button_label\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`partners_kicker\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`partners_heading\`;`)
  await db.run(sql`ALTER TABLE \`homepage_locales\` DROP COLUMN \`partners_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_categories_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_categories_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_categories_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_bestsellers_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_bestsellers_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_bestsellers_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_experiences_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_experiences_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_experiences_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_luxury_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_luxury_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_luxury_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_luxury_note_title\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_luxury_note_text\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_about_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_about_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_about_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_about_button_label\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_testimonials_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_testimonials_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_testimonials_intro\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_newsletter_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_newsletter_text\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_newsletter_note\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_newsletter_button_label\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_partners_kicker\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_partners_heading\`;`)
  await db.run(sql`ALTER TABLE \`_homepage_v_locales\` DROP COLUMN \`version_partners_intro\`;`)
}
