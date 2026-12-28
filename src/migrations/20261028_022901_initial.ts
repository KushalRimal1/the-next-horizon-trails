import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`treks_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_highlights_order_idx\` ON \`treks_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_highlights_parent_id_idx\` ON \`treks_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_highlights_locales_locale_parent_id_unique\` ON \`treks_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_highlights_locales_parent_id_idx\` ON \`treks_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_best_seasons\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_best_seasons_order_idx\` ON \`treks_best_seasons\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`treks_best_seasons_parent_idx\` ON \`treks_best_seasons\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_itinerary_meals\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` text NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`treks_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_itinerary_meals_order_idx\` ON \`treks_itinerary_meals\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`treks_itinerary_meals_parent_idx\` ON \`treks_itinerary_meals\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_itinerary\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`day\` text,
  	\`image_id\` integer,
  	\`walking_time\` text,
  	\`distance\` text,
  	\`overnight_altitude\` numeric,
  	\`highest_point_today\` numeric,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_itinerary_order_idx\` ON \`treks_itinerary\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_itinerary_parent_id_idx\` ON \`treks_itinerary\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_itinerary_image_idx\` ON \`treks_itinerary\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_itinerary_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`accommodation\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_itinerary_locales_locale_parent_id_unique\` ON \`treks_itinerary_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_itinerary_locales_parent_id_idx\` ON \`treks_itinerary_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_included_order_idx\` ON \`treks_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_included_parent_id_idx\` ON \`treks_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_included_locales_locale_parent_id_unique\` ON \`treks_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_included_locales_parent_id_idx\` ON \`treks_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_excluded_order_idx\` ON \`treks_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_excluded_parent_id_idx\` ON \`treks_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_excluded_locales_locale_parent_id_unique\` ON \`treks_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_excluded_locales_parent_id_idx\` ON \`treks_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_packing_list\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_packing_list_order_idx\` ON \`treks_packing_list\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_packing_list_parent_id_idx\` ON \`treks_packing_list\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_packing_list_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_packing_list\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_packing_list_locales_locale_parent_id_unique\` ON \`treks_packing_list_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_packing_list_locales_parent_id_idx\` ON \`treks_packing_list_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_faqs_order_idx\` ON \`treks_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_faqs_parent_id_idx\` ON \`treks_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_faqs_locales_locale_parent_id_unique\` ON \`treks_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_faqs_locales_parent_id_idx\` ON \`treks_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_gallery_order_idx\` ON \`treks_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_gallery_parent_id_idx\` ON \`treks_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_gallery_image_idx\` ON \`treks_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`treks\` (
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
  await db.run(sql`CREATE INDEX \`treks_destination_idx\` ON \`treks\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_hero_image_idx\` ON \`treks\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_seo_seo_og_image_idx\` ON \`treks\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_slug_idx\` ON \`treks\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`treks_updated_at_idx\` ON \`treks\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`treks_created_at_idx\` ON \`treks\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`treks__status_idx\` ON \`treks\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`treks_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`overview\` text,
  	\`max_altitude_label\` text,
  	\`group_size\` text,
  	\`seasons_note\` text,
  	\`start_end\` text,
  	\`accommodation\` text,
  	\`meals\` text,
  	\`pricing_price_note\` text,
  	\`pricing_availability_note\` text,
  	\`preparation\` text,
  	\`safety\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_locales_locale_parent_id_unique\` ON \`treks_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_locales_parent_id_idx\` ON \`treks_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_highlights_order_idx\` ON \`_treks_v_version_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_highlights_parent_id_idx\` ON \`_treks_v_version_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_highlights_locales_locale_parent_id_unique\` ON \`_treks_v_version_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_highlights_locales_parent_id_idx\` ON \`_treks_v_version_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_best_seasons\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_best_seasons_order_idx\` ON \`_treks_v_version_best_seasons\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_best_seasons_parent_idx\` ON \`_treks_v_version_best_seasons\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_itinerary_meals\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_treks_v_version_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_meals_order_idx\` ON \`_treks_v_version_itinerary_meals\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_meals_parent_idx\` ON \`_treks_v_version_itinerary_meals\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_itinerary\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`day\` text,
  	\`image_id\` integer,
  	\`walking_time\` text,
  	\`distance\` text,
  	\`overnight_altitude\` numeric,
  	\`highest_point_today\` numeric,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_order_idx\` ON \`_treks_v_version_itinerary\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_parent_id_idx\` ON \`_treks_v_version_itinerary\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_image_idx\` ON \`_treks_v_version_itinerary\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_itinerary_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`accommodation\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_itinerary_locales_locale_parent_id_unique\` ON \`_treks_v_version_itinerary_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_itinerary_locales_parent_id_idx\` ON \`_treks_v_version_itinerary_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_included_order_idx\` ON \`_treks_v_version_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_included_parent_id_idx\` ON \`_treks_v_version_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_included_locales_locale_parent_id_unique\` ON \`_treks_v_version_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_included_locales_parent_id_idx\` ON \`_treks_v_version_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_excluded_order_idx\` ON \`_treks_v_version_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_excluded_parent_id_idx\` ON \`_treks_v_version_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_excluded_locales_locale_parent_id_unique\` ON \`_treks_v_version_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_excluded_locales_parent_id_idx\` ON \`_treks_v_version_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_packing_list\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_packing_list_order_idx\` ON \`_treks_v_version_packing_list\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_packing_list_parent_id_idx\` ON \`_treks_v_version_packing_list\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_packing_list_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_packing_list\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_packing_list_locales_locale_parent_id_uniqu\` ON \`_treks_v_version_packing_list_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_packing_list_locales_parent_id_idx\` ON \`_treks_v_version_packing_list_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_faqs_order_idx\` ON \`_treks_v_version_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_faqs_parent_id_idx\` ON \`_treks_v_version_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_faqs_locales_locale_parent_id_unique\` ON \`_treks_v_version_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_faqs_locales_parent_id_idx\` ON \`_treks_v_version_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_gallery_order_idx\` ON \`_treks_v_version_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_gallery_parent_id_idx\` ON \`_treks_v_version_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_gallery_image_idx\` ON \`_treks_v_version_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v\` (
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
  await db.run(sql`CREATE TABLE \`_treks_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_overview\` text,
  	\`version_max_altitude_label\` text,
  	\`version_group_size\` text,
  	\`version_seasons_note\` text,
  	\`version_start_end\` text,
  	\`version_accommodation\` text,
  	\`version_meals\` text,
  	\`version_pricing_price_note\` text,
  	\`version_pricing_availability_note\` text,
  	\`version_preparation\` text,
  	\`version_safety\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_locales_locale_parent_id_unique\` ON \`_treks_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_locales_parent_id_idx\` ON \`_treks_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_highlights_order_idx\` ON \`tours_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_highlights_parent_id_idx\` ON \`tours_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_highlights_locales_locale_parent_id_unique\` ON \`tours_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_highlights_locales_parent_id_idx\` ON \`tours_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_best_seasons\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_best_seasons_order_idx\` ON \`tours_best_seasons\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tours_best_seasons_parent_idx\` ON \`tours_best_seasons\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_itinerary_meals\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` text NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`tours_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_itinerary_meals_order_idx\` ON \`tours_itinerary_meals\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`tours_itinerary_meals_parent_idx\` ON \`tours_itinerary_meals\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_itinerary\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`day\` text,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_itinerary_order_idx\` ON \`tours_itinerary\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_itinerary_parent_id_idx\` ON \`tours_itinerary\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_itinerary_image_idx\` ON \`tours_itinerary\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_itinerary_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`accommodation\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_itinerary_locales_locale_parent_id_unique\` ON \`tours_itinerary_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_itinerary_locales_parent_id_idx\` ON \`tours_itinerary_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_included_order_idx\` ON \`tours_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_included_parent_id_idx\` ON \`tours_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_included_locales_locale_parent_id_unique\` ON \`tours_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_included_locales_parent_id_idx\` ON \`tours_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_excluded_order_idx\` ON \`tours_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_excluded_parent_id_idx\` ON \`tours_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_excluded_locales_locale_parent_id_unique\` ON \`tours_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_excluded_locales_parent_id_idx\` ON \`tours_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_faqs_order_idx\` ON \`tours_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_faqs_parent_id_idx\` ON \`tours_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_faqs_locales_locale_parent_id_unique\` ON \`tours_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_faqs_locales_parent_id_idx\` ON \`tours_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_gallery_order_idx\` ON \`tours_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_gallery_parent_id_idx\` ON \`tours_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_gallery_image_idx\` ON \`tours_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`tours\` (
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
  await db.run(sql`CREATE INDEX \`tours_destination_idx\` ON \`tours\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_hero_image_idx\` ON \`tours\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_seo_seo_og_image_idx\` ON \`tours\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_slug_idx\` ON \`tours\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`tours_updated_at_idx\` ON \`tours\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`tours_created_at_idx\` ON \`tours\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`tours__status_idx\` ON \`tours\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`tours_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`overview\` text,
  	\`max_altitude_label\` text,
  	\`group_size\` text,
  	\`seasons_note\` text,
  	\`start_end\` text,
  	\`accommodation\` text,
  	\`meals\` text,
  	\`pricing_price_note\` text,
  	\`pricing_availability_note\` text,
  	\`practical_info\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_locales_locale_parent_id_unique\` ON \`tours_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_locales_parent_id_idx\` ON \`tours_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_highlights_order_idx\` ON \`_tours_v_version_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_highlights_parent_id_idx\` ON \`_tours_v_version_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_highlights_locales_locale_parent_id_unique\` ON \`_tours_v_version_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_highlights_locales_parent_id_idx\` ON \`_tours_v_version_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_best_seasons\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_best_seasons_order_idx\` ON \`_tours_v_version_best_seasons\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_best_seasons_parent_idx\` ON \`_tours_v_version_best_seasons\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_itinerary_meals\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_tours_v_version_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_meals_order_idx\` ON \`_tours_v_version_itinerary_meals\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_meals_parent_idx\` ON \`_tours_v_version_itinerary_meals\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_itinerary\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`day\` text,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_order_idx\` ON \`_tours_v_version_itinerary\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_parent_id_idx\` ON \`_tours_v_version_itinerary\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_image_idx\` ON \`_tours_v_version_itinerary\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_itinerary_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`accommodation\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_itinerary\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_itinerary_locales_locale_parent_id_unique\` ON \`_tours_v_version_itinerary_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_itinerary_locales_parent_id_idx\` ON \`_tours_v_version_itinerary_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_included_order_idx\` ON \`_tours_v_version_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_included_parent_id_idx\` ON \`_tours_v_version_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_included_locales_locale_parent_id_unique\` ON \`_tours_v_version_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_included_locales_parent_id_idx\` ON \`_tours_v_version_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_excluded_order_idx\` ON \`_tours_v_version_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_excluded_parent_id_idx\` ON \`_tours_v_version_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_excluded_locales_locale_parent_id_unique\` ON \`_tours_v_version_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_excluded_locales_parent_id_idx\` ON \`_tours_v_version_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_faqs_order_idx\` ON \`_tours_v_version_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_faqs_parent_id_idx\` ON \`_tours_v_version_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_faqs_locales_locale_parent_id_unique\` ON \`_tours_v_version_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_faqs_locales_parent_id_idx\` ON \`_tours_v_version_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_gallery_order_idx\` ON \`_tours_v_version_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_gallery_parent_id_idx\` ON \`_tours_v_version_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_gallery_image_idx\` ON \`_tours_v_version_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v\` (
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
  await db.run(sql`CREATE TABLE \`_tours_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_overview\` text,
  	\`version_max_altitude_label\` text,
  	\`version_group_size\` text,
  	\`version_seasons_note\` text,
  	\`version_start_end\` text,
  	\`version_accommodation\` text,
  	\`version_meals\` text,
  	\`version_pricing_price_note\` text,
  	\`version_pricing_availability_note\` text,
  	\`version_practical_info\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_locales_locale_parent_id_unique\` ON \`_tours_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_locales_parent_id_idx\` ON \`_tours_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_highlights_order_idx\` ON \`helicopter_tours_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_highlights_parent_id_idx\` ON \`helicopter_tours_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_highlights_locales_locale_parent_id_unique\` ON \`helicopter_tours_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_highlights_locales_parent_id_idx\` ON \`helicopter_tours_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_route_stops\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_route_stops_order_idx\` ON \`helicopter_tours_route_stops\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_route_stops_parent_id_idx\` ON \`helicopter_tours_route_stops\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_route_stops_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_route_stops\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_route_stops_locales_locale_parent_id_unique\` ON \`helicopter_tours_route_stops_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_route_stops_locales_parent_id_idx\` ON \`helicopter_tours_route_stops_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_charter_options\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_charter_options_order_idx\` ON \`helicopter_tours_charter_options\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_charter_options_parent_idx\` ON \`helicopter_tours_charter_options\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_included_order_idx\` ON \`helicopter_tours_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_included_parent_id_idx\` ON \`helicopter_tours_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_included_locales_locale_parent_id_unique\` ON \`helicopter_tours_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_included_locales_parent_id_idx\` ON \`helicopter_tours_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_excluded_order_idx\` ON \`helicopter_tours_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_excluded_parent_id_idx\` ON \`helicopter_tours_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_excluded_locales_locale_parent_id_unique\` ON \`helicopter_tours_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_excluded_locales_parent_id_idx\` ON \`helicopter_tours_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_faqs_order_idx\` ON \`helicopter_tours_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_faqs_parent_id_idx\` ON \`helicopter_tours_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_faqs_locales_locale_parent_id_unique\` ON \`helicopter_tours_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_faqs_locales_parent_id_idx\` ON \`helicopter_tours_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`helicopter_tours_gallery_order_idx\` ON \`helicopter_tours_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_gallery_parent_id_idx\` ON \`helicopter_tours_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_gallery_image_idx\` ON \`helicopter_tours_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours\` (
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
  await db.run(sql`CREATE INDEX \`helicopter_tours_destination_idx\` ON \`helicopter_tours\` (\`destination_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_hero_image_idx\` ON \`helicopter_tours\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_seo_seo_og_image_idx\` ON \`helicopter_tours\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_slug_idx\` ON \`helicopter_tours\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_updated_at_idx\` ON \`helicopter_tours\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_created_at_idx\` ON \`helicopter_tours\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours__status_idx\` ON \`helicopter_tours\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`helicopter_tours_locales\` (
  	\`title\` text,
  	\`summary\` text,
  	\`overview\` text,
  	\`route\` text,
  	\`duration_text\` text,
  	\`passenger_limits\` text,
  	\`weight_limits\` text,
  	\`weather_policy\` text,
  	\`cancellation_policy\` text,
  	\`pricing_price_note\` text,
  	\`pricing_availability_note\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`helicopter_tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`helicopter_tours_locales_locale_parent_id_unique\` ON \`helicopter_tours_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`helicopter_tours_locales_parent_id_idx\` ON \`helicopter_tours_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_highlights_order_idx\` ON \`_helicopter_tours_v_version_highlights\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_highlights_parent_id_idx\` ON \`_helicopter_tours_v_version_highlights\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_highlights_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_highlights\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_highlights_locales_locale_parent\` ON \`_helicopter_tours_v_version_highlights_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_highlights_locales_parent_id_idx\` ON \`_helicopter_tours_v_version_highlights_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_route_stops\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_route_stops_order_idx\` ON \`_helicopter_tours_v_version_route_stops\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_route_stops_parent_id_idx\` ON \`_helicopter_tours_v_version_route_stops\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_route_stops_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_route_stops\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_route_stops_locales_locale_paren\` ON \`_helicopter_tours_v_version_route_stops_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_route_stops_locales_parent_i_idx\` ON \`_helicopter_tours_v_version_route_stops_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_charter_options\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_charter_options_order_idx\` ON \`_helicopter_tours_v_version_charter_options\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_charter_options_parent_idx\` ON \`_helicopter_tours_v_version_charter_options\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_included\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_included_order_idx\` ON \`_helicopter_tours_v_version_included\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_included_parent_id_idx\` ON \`_helicopter_tours_v_version_included\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_included_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_included\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_included_locales_locale_parent_i\` ON \`_helicopter_tours_v_version_included_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_included_locales_parent_id_idx\` ON \`_helicopter_tours_v_version_included_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_excluded\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_excluded_order_idx\` ON \`_helicopter_tours_v_version_excluded\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_excluded_parent_id_idx\` ON \`_helicopter_tours_v_version_excluded\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_excluded_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_excluded\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_excluded_locales_locale_parent_i\` ON \`_helicopter_tours_v_version_excluded_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_excluded_locales_parent_id_idx\` ON \`_helicopter_tours_v_version_excluded_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_faqs_order_idx\` ON \`_helicopter_tours_v_version_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_faqs_parent_id_idx\` ON \`_helicopter_tours_v_version_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_faqs_locales\` (
  	\`question\` text,
  	\`answer\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v_version_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_version_faqs_locales_locale_parent_id_un\` ON \`_helicopter_tours_v_version_faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_faqs_locales_parent_id_idx\` ON \`_helicopter_tours_v_version_faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_version_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_gallery_order_idx\` ON \`_helicopter_tours_v_version_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_gallery_parent_id_idx\` ON \`_helicopter_tours_v_version_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_version_gallery_image_idx\` ON \`_helicopter_tours_v_version_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v\` (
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
  await db.run(sql`CREATE TABLE \`_helicopter_tours_v_locales\` (
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_overview\` text,
  	\`version_route\` text,
  	\`version_duration_text\` text,
  	\`version_passenger_limits\` text,
  	\`version_weight_limits\` text,
  	\`version_weather_policy\` text,
  	\`version_cancellation_policy\` text,
  	\`version_pricing_price_note\` text,
  	\`version_pricing_availability_note\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_helicopter_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_helicopter_tours_v_locales_locale_parent_id_unique\` ON \`_helicopter_tours_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_helicopter_tours_v_locales_parent_id_idx\` ON \`_helicopter_tours_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`destinations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`country\` text DEFAULT 'Nepal' NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`slug\` text NOT NULL,
  	\`show_on_homepage\` integer DEFAULT true,
  	\`sort_order\` numeric DEFAULT 100,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`destinations_image_idx\` ON \`destinations\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`destinations_slug_idx\` ON \`destinations\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`destinations_seo_seo_og_image_idx\` ON \`destinations\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`destinations_updated_at_idx\` ON \`destinations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`destinations_created_at_idx\` ON \`destinations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`destinations_locales\` (
  	\`name\` text NOT NULL,
  	\`tagline\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`destinations\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`destinations_locales_locale_parent_id_unique\` ON \`destinations_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`destinations_locales_parent_id_idx\` ON \`destinations_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`posts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`cover_image_id\` integer,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`slug\` text,
  	\`category\` text DEFAULT 'planning',
  	\`published_at\` text,
  	\`author_name\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`cover_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`posts_cover_image_idx\` ON \`posts\` (\`cover_image_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_seo_seo_og_image_idx\` ON \`posts\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`posts_slug_idx\` ON \`posts\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`posts_updated_at_idx\` ON \`posts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`posts_created_at_idx\` ON \`posts\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`posts__status_idx\` ON \`posts\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`posts_locales\` (
  	\`title\` text,
  	\`excerpt\` text,
  	\`content\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`posts_locales_locale_parent_id_unique\` ON \`posts_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_locales_parent_id_idx\` ON \`posts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_cover_image_id\` integer,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version_slug\` text,
  	\`version_category\` text DEFAULT 'planning',
  	\`version_published_at\` text,
  	\`version_author_name\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	\`autosave\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_cover_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_posts_v_parent_idx\` ON \`_posts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_cover_image_idx\` ON \`_posts_v\` (\`version_cover_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_seo_version_seo_og_image_idx\` ON \`_posts_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_slug_idx\` ON \`_posts_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_updated_at_idx\` ON \`_posts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_created_at_idx\` ON \`_posts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version__status_idx\` ON \`_posts_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_created_at_idx\` ON \`_posts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_updated_at_idx\` ON \`_posts_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_snapshot_idx\` ON \`_posts_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_published_locale_idx\` ON \`_posts_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_latest_idx\` ON \`_posts_v\` (\`latest\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_autosave_idx\` ON \`_posts_v\` (\`autosave\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v_locales\` (
  	\`version_title\` text,
  	\`version_excerpt\` text,
  	\`version_content\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_posts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_posts_v_locales_locale_parent_id_unique\` ON \`_posts_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_locales_parent_id_idx\` ON \`_posts_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`faqs\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text DEFAULT 'general',
  	\`order\` numeric DEFAULT 100,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`faqs_updated_at_idx\` ON \`faqs\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`faqs_created_at_idx\` ON \`faqs\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`faqs_locales\` (
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`faqs_locales_locale_parent_id_unique\` ON \`faqs_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`faqs_locales_parent_id_idx\` ON \`faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`reviews\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`traveler_name\` text NOT NULL,
  	\`country\` text,
  	\`trip_name\` text,
  	\`travel_date\` text,
  	\`rating\` numeric,
  	\`text\` text NOT NULL,
  	\`source\` text DEFAULT 'direct',
  	\`source_url\` text,
  	\`genuine_confirmed\` integer DEFAULT false,
  	\`approved\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`reviews_updated_at_idx\` ON \`reviews\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`reviews_created_at_idx\` ON \`reviews\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`pages_seo_seo_og_image_idx\` ON \`pages\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_slug_idx\` ON \`pages\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`pages_updated_at_idx\` ON \`pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_created_at_idx\` ON \`pages\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`pages__status_idx\` ON \`pages\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`pages_locales\` (
  	\`title\` text,
  	\`content\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_locales_locale_parent_id_unique\` ON \`pages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`pages_locales_parent_id_idx\` ON \`pages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_seo_og_image_id\` integer,
  	\`version_seo_no_index\` integer DEFAULT false,
  	\`version_slug\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`snapshot\` integer,
  	\`published_locale\` text,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_seo_version_seo_og_image_idx\` ON \`_pages_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_slug_idx\` ON \`_pages_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_snapshot_idx\` ON \`_pages_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_published_locale_idx\` ON \`_pages_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_latest_idx\` ON \`_pages_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v_locales\` (
  	\`version_title\` text,
  	\`version_content\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_pages_v_locales_locale_parent_id_unique\` ON \`_pages_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_locales_parent_id_idx\` ON \`_pages_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`credit\` text,
  	\`license\` text,
  	\`license_url\` text,
  	\`source_url\` text,
  	\`remote_url\` text,
  	\`usage_rights\` text DEFAULT 'owned' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_og_url\` text,
  	\`sizes_og_width\` numeric,
  	\`sizes_og_height\` numeric,
  	\`sizes_og_mime_type\` text,
  	\`sizes_og_filesize\` numeric,
  	\`sizes_og_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_og_sizes_og_filename_idx\` ON \`media\` (\`sizes_og_filename\`);`)
  await db.run(sql`CREATE TABLE \`media_locales\` (
  	\`alt\` text NOT NULL,
  	\`caption\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`media_locales_locale_parent_id_unique\` ON \`media_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_locales_parent_id_idx\` ON \`media_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`inquiries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`status\` text DEFAULT 'new',
  	\`internal_notes\` text,
  	\`name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`country\` text,
  	\`trip_interest\` text,
  	\`start_date\` text,
  	\`end_date\` text,
  	\`flexible_dates\` integer,
  	\`group_size\` numeric,
  	\`message\` text,
  	\`source_page\` text,
  	\`privacy_consent\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`inquiries_updated_at_idx\` ON \`inquiries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`inquiries_created_at_idx\` ON \`inquiries\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`role\` text DEFAULT 'editor' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_jobs_log\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`executed_at\` text NOT NULL,
  	\`completed_at\` text NOT NULL,
  	\`task_slug\` text NOT NULL,
  	\`task_i_d\` text NOT NULL,
  	\`input\` text,
  	\`output\` text,
  	\`state\` text NOT NULL,
  	\`error\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`payload_jobs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_order_idx\` ON \`payload_jobs_log\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_log_parent_id_idx\` ON \`payload_jobs_log\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_jobs\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`input\` text,
  	\`completed_at\` text,
  	\`total_tried\` numeric DEFAULT 0,
  	\`has_error\` integer DEFAULT false,
  	\`error\` text,
  	\`task_slug\` text,
  	\`queue\` text DEFAULT 'default',
  	\`wait_until\` text,
  	\`processing\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_jobs_completed_at_idx\` ON \`payload_jobs\` (\`completed_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_total_tried_idx\` ON \`payload_jobs\` (\`total_tried\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_has_error_idx\` ON \`payload_jobs\` (\`has_error\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_task_slug_idx\` ON \`payload_jobs\` (\`task_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_queue_idx\` ON \`payload_jobs\` (\`queue\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_wait_until_idx\` ON \`payload_jobs\` (\`wait_until\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_processing_idx\` ON \`payload_jobs\` (\`processing\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_updated_at_idx\` ON \`payload_jobs\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_jobs_created_at_idx\` ON \`payload_jobs\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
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
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`homepage_hero_proof\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_hero_proof_order_idx\` ON \`homepage_hero_proof\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_hero_proof_parent_id_idx\` ON \`homepage_hero_proof\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_hero_proof_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage_hero_proof\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`homepage_hero_proof_locales_locale_parent_id_unique\` ON \`homepage_hero_proof_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_hero_proof_locales_parent_id_idx\` ON \`homepage_hero_proof_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_trust_reasons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_trust_reasons_order_idx\` ON \`homepage_trust_reasons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_trust_reasons_parent_id_idx\` ON \`homepage_trust_reasons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_trust_reasons_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage_trust_reasons\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`homepage_trust_reasons_locales_locale_parent_id_unique\` ON \`homepage_trust_reasons_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_trust_reasons_locales_parent_id_idx\` ON \`homepage_trust_reasons_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_image_id\` integer,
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
  await db.run(sql`CREATE INDEX \`homepage_hero_hero_image_idx\` ON \`homepage\` (\`hero_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_heli_heli_image_idx\` ON \`homepage\` (\`heli_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_trust_trust_image_idx\` ON \`homepage\` (\`trust_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_seo_seo_og_image_idx\` ON \`homepage\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage__status_idx\` ON \`homepage\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`homepage_locales\` (
  	\`topline_text\` text,
  	\`topline_link_label\` text,
  	\`hero_eyebrow\` text,
  	\`hero_heading\` text,
  	\`hero_intro\` text,
  	\`hero_primary_label\` text,
  	\`hero_secondary_label\` text,
  	\`treks_kicker\` text,
  	\`treks_heading\` text,
  	\`treks_intro\` text,
  	\`tours_kicker\` text,
  	\`tours_heading\` text,
  	\`tours_intro\` text,
  	\`heli_kicker\` text,
  	\`heli_heading\` text,
  	\`heli_intro\` text,
  	\`destinations_kicker\` text,
  	\`destinations_heading\` text,
  	\`destinations_intro\` text,
  	\`trust_kicker\` text,
  	\`trust_heading\` text,
  	\`trust_intro\` text,
  	\`trust_note_title\` text,
  	\`trust_note_text\` text,
  	\`story_eyebrow\` text,
  	\`story_heading\` text,
  	\`story_text\` text,
  	\`story_button_label\` text,
  	\`promise_kicker\` text,
  	\`promise_quote\` text,
  	\`promise_cite\` text,
  	\`faq_kicker\` text,
  	\`faq_heading\` text,
  	\`journal_kicker\` text,
  	\`journal_heading\` text,
  	\`journal_intro\` text,
  	\`contact_eyebrow\` text,
  	\`contact_heading\` text,
  	\`contact_text\` text,
  	\`contact_button_label\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`homepage_locales_locale_parent_id_unique\` ON \`homepage_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_locales_parent_id_idx\` ON \`homepage_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_rels\` (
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
  await db.run(sql`CREATE INDEX \`homepage_rels_order_idx\` ON \`homepage_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_parent_idx\` ON \`homepage_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_path_idx\` ON \`homepage_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_treks_id_idx\` ON \`homepage_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_tours_id_idx\` ON \`homepage_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_helicopter_tours_id_idx\` ON \`homepage_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_rels_faqs_id_idx\` ON \`homepage_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_hero_proof\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_hero_proof_order_idx\` ON \`_homepage_v_version_hero_proof\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_hero_proof_parent_id_idx\` ON \`_homepage_v_version_hero_proof\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_hero_proof_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v_version_hero_proof\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_homepage_v_version_hero_proof_locales_locale_parent_id_uniq\` ON \`_homepage_v_version_hero_proof_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_hero_proof_locales_parent_id_idx\` ON \`_homepage_v_version_hero_proof_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_trust_reasons\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_trust_reasons_order_idx\` ON \`_homepage_v_version_trust_reasons\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_trust_reasons_parent_id_idx\` ON \`_homepage_v_version_trust_reasons\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_version_trust_reasons_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v_version_trust_reasons\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_homepage_v_version_trust_reasons_locales_locale_parent_id_u\` ON \`_homepage_v_version_trust_reasons_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_version_trust_reasons_locales_parent_id_idx\` ON \`_homepage_v_version_trust_reasons_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_image_id\` integer,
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
  await db.run(sql`CREATE TABLE \`_homepage_v_locales\` (
  	\`version_topline_text\` text,
  	\`version_topline_link_label\` text,
  	\`version_hero_eyebrow\` text,
  	\`version_hero_heading\` text,
  	\`version_hero_intro\` text,
  	\`version_hero_primary_label\` text,
  	\`version_hero_secondary_label\` text,
  	\`version_treks_kicker\` text,
  	\`version_treks_heading\` text,
  	\`version_treks_intro\` text,
  	\`version_tours_kicker\` text,
  	\`version_tours_heading\` text,
  	\`version_tours_intro\` text,
  	\`version_heli_kicker\` text,
  	\`version_heli_heading\` text,
  	\`version_heli_intro\` text,
  	\`version_destinations_kicker\` text,
  	\`version_destinations_heading\` text,
  	\`version_destinations_intro\` text,
  	\`version_trust_kicker\` text,
  	\`version_trust_heading\` text,
  	\`version_trust_intro\` text,
  	\`version_trust_note_title\` text,
  	\`version_trust_note_text\` text,
  	\`version_story_eyebrow\` text,
  	\`version_story_heading\` text,
  	\`version_story_text\` text,
  	\`version_story_button_label\` text,
  	\`version_promise_kicker\` text,
  	\`version_promise_quote\` text,
  	\`version_promise_cite\` text,
  	\`version_faq_kicker\` text,
  	\`version_faq_heading\` text,
  	\`version_journal_kicker\` text,
  	\`version_journal_heading\` text,
  	\`version_journal_intro\` text,
  	\`version_contact_eyebrow\` text,
  	\`version_contact_heading\` text,
  	\`version_contact_text\` text,
  	\`version_contact_button_label\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_homepage_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_homepage_v_locales_locale_parent_id_unique\` ON \`_homepage_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_locales_parent_id_idx\` ON \`_homepage_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_homepage_v_rels\` (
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
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_order_idx\` ON \`_homepage_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_parent_idx\` ON \`_homepage_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_path_idx\` ON \`_homepage_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_treks_id_idx\` ON \`_homepage_v_rels\` (\`treks_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_tours_id_idx\` ON \`_homepage_v_rels\` (\`tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_helicopter_tours_id_idx\` ON \`_homepage_v_rels\` (\`helicopter_tours_id\`);`)
  await db.run(sql`CREATE INDEX \`_homepage_v_rels_faqs_id_idx\` ON \`_homepage_v_rels\` (\`faqs_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_values\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_values_order_idx\` ON \`about_page_values\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_values_parent_id_idx\` ON \`about_page_values\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_values_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_values\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_values_locales_locale_parent_id_unique\` ON \`about_page_values_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_values_locales_parent_id_idx\` ON \`about_page_values_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`photo_id\` integer,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_team_order_idx\` ON \`about_page_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_team_parent_id_idx\` ON \`about_page_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_team_photo_idx\` ON \`about_page_team\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_team_locales\` (
  	\`role\` text,
  	\`bio\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_team_locales_locale_parent_id_unique\` ON \`about_page_team_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_team_locales_parent_id_idx\` ON \`about_page_team_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`image_id\` integer,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_image_idx\` ON \`about_page\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_seo_seo_og_image_idx\` ON \`about_page\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page__status_idx\` ON \`about_page\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`about_page_locales\` (
  	\`heading\` text,
  	\`intro\` text,
  	\`story\` text,
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_locales_locale_parent_id_unique\` ON \`about_page_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_locales_parent_id_idx\` ON \`about_page_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_values\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_values_order_idx\` ON \`_about_page_v_version_values\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_values_parent_id_idx\` ON \`_about_page_v_version_values\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_values_locales\` (
  	\`title\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_values\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_values_locales_locale_parent_id_unique\` ON \`_about_page_v_version_values_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_values_locales_parent_id_idx\` ON \`_about_page_v_version_values_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_team\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`photo_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_team_order_idx\` ON \`_about_page_v_version_team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_team_parent_id_idx\` ON \`_about_page_v_version_team\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_team_photo_idx\` ON \`_about_page_v_version_team\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_team_locales\` (
  	\`role\` text,
  	\`bio\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_team\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_team_locales_locale_parent_id_unique\` ON \`_about_page_v_version_team_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_team_locales_parent_id_idx\` ON \`_about_page_v_version_team_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_image_id\` integer,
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
  	FOREIGN KEY (\`version_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_version_image_idx\` ON \`_about_page_v\` (\`version_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_seo_version_seo_og_image_idx\` ON \`_about_page_v\` (\`version_seo_og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_version__status_idx\` ON \`_about_page_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_created_at_idx\` ON \`_about_page_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_updated_at_idx\` ON \`_about_page_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_snapshot_idx\` ON \`_about_page_v\` (\`snapshot\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_published_locale_idx\` ON \`_about_page_v\` (\`published_locale\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_latest_idx\` ON \`_about_page_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_locales\` (
  	\`version_heading\` text,
  	\`version_intro\` text,
  	\`version_story\` text,
  	\`version_seo_meta_title\` text,
  	\`version_seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_locales_locale_parent_id_unique\` ON \`_about_page_v_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_locales_parent_id_idx\` ON \`_about_page_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`platform\` text NOT NULL,
  	\`url\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_social_order_idx\` ON \`site_settings_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_social_parent_id_idx\` ON \`site_settings_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_registration\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`detail\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_registration_order_idx\` ON \`site_settings_registration\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_registration_parent_id_idx\` ON \`site_settings_registration\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`company_name\` text DEFAULT 'The Next Horizon' NOT NULL,
  	\`logo_id\` integer,
  	\`contact_is_placeholder\` integer DEFAULT true,
  	\`contact_email\` text NOT NULL,
  	\`contact_phone\` text,
  	\`contact_whatsapp\` text,
  	\`contact_map_url\` text,
  	\`default_seo_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_default_seo_default_seo_image_idx\` ON \`site_settings\` (\`default_seo_image_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_locales\` (
  	\`tagline\` text,
  	\`logo_subline\` text DEFAULT 'Travel · Tours · Trekking',
  	\`contact_address\` text,
  	\`contact_office_hours\` text,
  	\`default_seo_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`pages_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_rels_order_idx\` ON \`site_settings_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_rels_parent_idx\` ON \`site_settings_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_rels_path_idx\` ON \`site_settings_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_rels_pages_id_idx\` ON \`site_settings_rels\` (\`pages_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`treks_highlights\`;`)
  await db.run(sql`DROP TABLE \`treks_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_best_seasons\`;`)
  await db.run(sql`DROP TABLE \`treks_itinerary_meals\`;`)
  await db.run(sql`DROP TABLE \`treks_itinerary\`;`)
  await db.run(sql`DROP TABLE \`treks_itinerary_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_included\`;`)
  await db.run(sql`DROP TABLE \`treks_included_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_excluded\`;`)
  await db.run(sql`DROP TABLE \`treks_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_packing_list\`;`)
  await db.run(sql`DROP TABLE \`treks_packing_list_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_faqs\`;`)
  await db.run(sql`DROP TABLE \`treks_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_gallery\`;`)
  await db.run(sql`DROP TABLE \`treks\`;`)
  await db.run(sql`DROP TABLE \`treks_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_highlights\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_best_seasons\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_itinerary_meals\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_itinerary\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_itinerary_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_included\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_included_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_excluded\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_packing_list\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_packing_list_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_faqs\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_gallery\`;`)
  await db.run(sql`DROP TABLE \`_treks_v\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_highlights\`;`)
  await db.run(sql`DROP TABLE \`tours_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_best_seasons\`;`)
  await db.run(sql`DROP TABLE \`tours_itinerary_meals\`;`)
  await db.run(sql`DROP TABLE \`tours_itinerary\`;`)
  await db.run(sql`DROP TABLE \`tours_itinerary_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_included\`;`)
  await db.run(sql`DROP TABLE \`tours_included_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_excluded\`;`)
  await db.run(sql`DROP TABLE \`tours_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_faqs\`;`)
  await db.run(sql`DROP TABLE \`tours_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_gallery\`;`)
  await db.run(sql`DROP TABLE \`tours\`;`)
  await db.run(sql`DROP TABLE \`tours_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_highlights\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_best_seasons\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_itinerary_meals\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_itinerary\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_itinerary_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_included\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_included_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_excluded\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_faqs\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_gallery\`;`)
  await db.run(sql`DROP TABLE \`_tours_v\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_highlights\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_route_stops\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_route_stops_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_charter_options\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_included\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_included_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_excluded\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_faqs\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_gallery\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours\`;`)
  await db.run(sql`DROP TABLE \`helicopter_tours_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_highlights\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_highlights_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_route_stops\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_route_stops_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_charter_options\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_included\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_included_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_excluded\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_excluded_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_faqs\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_version_gallery\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v\`;`)
  await db.run(sql`DROP TABLE \`_helicopter_tours_v_locales\`;`)
  await db.run(sql`DROP TABLE \`destinations\`;`)
  await db.run(sql`DROP TABLE \`destinations_locales\`;`)
  await db.run(sql`DROP TABLE \`posts\`;`)
  await db.run(sql`DROP TABLE \`posts_locales\`;`)
  await db.run(sql`DROP TABLE \`_posts_v\`;`)
  await db.run(sql`DROP TABLE \`_posts_v_locales\`;`)
  await db.run(sql`DROP TABLE \`faqs\`;`)
  await db.run(sql`DROP TABLE \`faqs_locales\`;`)
  await db.run(sql`DROP TABLE \`reviews\`;`)
  await db.run(sql`DROP TABLE \`pages\`;`)
  await db.run(sql`DROP TABLE \`pages_locales\`;`)
  await db.run(sql`DROP TABLE \`_pages_v\`;`)
  await db.run(sql`DROP TABLE \`_pages_v_locales\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`media_locales\`;`)
  await db.run(sql`DROP TABLE \`inquiries\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_jobs_log\`;`)
  await db.run(sql`DROP TABLE \`payload_jobs\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`homepage_hero_proof\`;`)
  await db.run(sql`DROP TABLE \`homepage_hero_proof_locales\`;`)
  await db.run(sql`DROP TABLE \`homepage_trust_reasons\`;`)
  await db.run(sql`DROP TABLE \`homepage_trust_reasons_locales\`;`)
  await db.run(sql`DROP TABLE \`homepage\`;`)
  await db.run(sql`DROP TABLE \`homepage_locales\`;`)
  await db.run(sql`DROP TABLE \`homepage_rels\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_hero_proof\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_hero_proof_locales\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_trust_reasons\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_version_trust_reasons_locales\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_locales\`;`)
  await db.run(sql`DROP TABLE \`_homepage_v_rels\`;`)
  await db.run(sql`DROP TABLE \`about_page_values\`;`)
  await db.run(sql`DROP TABLE \`about_page_values_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_team\`;`)
  await db.run(sql`DROP TABLE \`about_page_team_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page\`;`)
  await db.run(sql`DROP TABLE \`about_page_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_values\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_values_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_team\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_team_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_social\`;`)
  await db.run(sql`DROP TABLE \`site_settings_registration\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_rels\`;`)
}
