import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`about_page_co_founders\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`photo_id\` integer,
  	\`photo_url\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_co_founders_order_idx\` ON \`about_page_co_founders\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_co_founders_parent_id_idx\` ON \`about_page_co_founders\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_co_founders_photo_idx\` ON \`about_page_co_founders\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_co_founders_locales\` (
  	\`role\` text DEFAULT 'Co-Founder',
  	\`bio\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_co_founders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_co_founders_locales_locale_parent_id_unique\` ON \`about_page_co_founders_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_co_founders_locales_parent_id_idx\` ON \`about_page_co_founders_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_guides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`photo_id\` integer,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_guides_order_idx\` ON \`about_page_guides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_guides_parent_id_idx\` ON \`about_page_guides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_guides_photo_idx\` ON \`about_page_guides\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_guides_locales\` (
  	\`title\` text,
  	\`subtitle\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_guides\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_guides_locales_locale_parent_id_unique\` ON \`about_page_guides_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_guides_locales_parent_id_idx\` ON \`about_page_guides_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_body_order_idx\` ON \`about_page_subpages_sections_body\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_body_parent_id_idx\` ON \`about_page_subpages_sections_body\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_body_locales\` (
  	\`paragraph\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections_body\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_subpages_sections_body_locales_locale_parent_id_u\` ON \`about_page_subpages_sections_body_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_body_locales_parent_id_idx\` ON \`about_page_subpages_sections_body_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_bullets\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_bullets_order_idx\` ON \`about_page_subpages_sections_bullets\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_bullets_parent_id_idx\` ON \`about_page_subpages_sections_bullets\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_bullets_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections_bullets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_subpages_sections_bullets_locales_locale_parent_i\` ON \`about_page_subpages_sections_bullets_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_bullets_locales_parent_id_idx\` ON \`about_page_subpages_sections_bullets_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_cards_order_idx\` ON \`about_page_subpages_sections_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_cards_parent_id_idx\` ON \`about_page_subpages_sections_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_cards_locales\` (
  	\`title\` text,
  	\`subtitle\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections_cards\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_subpages_sections_cards_locales_locale_parent_id_\` ON \`about_page_subpages_sections_cards_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_cards_locales_parent_id_idx\` ON \`about_page_subpages_sections_cards_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_order_idx\` ON \`about_page_subpages_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_parent_id_idx\` ON \`about_page_subpages_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_sections_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_subpages_sections_locales_locale_parent_id_unique\` ON \`about_page_subpages_sections_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_sections_locales_parent_id_idx\` ON \`about_page_subpages_sections_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`slug\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`about_page_subpages_order_idx\` ON \`about_page_subpages\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_parent_id_idx\` ON \`about_page_subpages\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`about_page_subpages_locales\` (
  	\`title\` text,
  	\`eyebrow\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page_subpages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`about_page_subpages_locales_locale_parent_id_unique\` ON \`about_page_subpages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`about_page_subpages_locales_parent_id_idx\` ON \`about_page_subpages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_co_founders\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`photo_id\` integer,
  	\`photo_url\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_co_founders_order_idx\` ON \`_about_page_v_version_co_founders\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_co_founders_parent_id_idx\` ON \`_about_page_v_version_co_founders\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_co_founders_photo_idx\` ON \`_about_page_v_version_co_founders\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_co_founders_locales\` (
  	\`role\` text DEFAULT 'Co-Founder',
  	\`bio\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_co_founders\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_co_founders_locales_locale_parent_id_u\` ON \`_about_page_v_version_co_founders_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_co_founders_locales_parent_id_idx\` ON \`_about_page_v_version_co_founders_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_guides\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`photo_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_guides_order_idx\` ON \`_about_page_v_version_guides\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_guides_parent_id_idx\` ON \`_about_page_v_version_guides\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_guides_photo_idx\` ON \`_about_page_v_version_guides\` (\`photo_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_guides_locales\` (
  	\`title\` text,
  	\`subtitle\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_guides\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_guides_locales_locale_parent_id_unique\` ON \`_about_page_v_version_guides_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_guides_locales_parent_id_idx\` ON \`_about_page_v_version_guides_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_body_order_idx\` ON \`_about_page_v_version_subpages_sections_body\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_body_parent_id_idx\` ON \`_about_page_v_version_subpages_sections_body\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_body_locales\` (
  	\`paragraph\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections_body\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_subpages_sections_body_locales_locale_\` ON \`_about_page_v_version_subpages_sections_body_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_body_locales_par_idx\` ON \`_about_page_v_version_subpages_sections_body_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_bullets\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_bullets_order_idx\` ON \`_about_page_v_version_subpages_sections_bullets\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_bullets_parent_id_idx\` ON \`_about_page_v_version_subpages_sections_bullets\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_bullets_locales\` (
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections_bullets\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_subpages_sections_bullets_locales_loca\` ON \`_about_page_v_version_subpages_sections_bullets_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_bullets_locales__idx\` ON \`_about_page_v_version_subpages_sections_bullets_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_cards_order_idx\` ON \`_about_page_v_version_subpages_sections_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_cards_parent_id_idx\` ON \`_about_page_v_version_subpages_sections_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_cards_locales\` (
  	\`title\` text,
  	\`subtitle\` text,
  	\`text\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections_cards\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_subpages_sections_cards_locales_locale\` ON \`_about_page_v_version_subpages_sections_cards_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_cards_locales_pa_idx\` ON \`_about_page_v_version_subpages_sections_cards_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_order_idx\` ON \`_about_page_v_version_subpages_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_parent_id_idx\` ON \`_about_page_v_version_subpages_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_sections_locales\` (
  	\`heading\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_subpages_sections_locales_locale_paren\` ON \`_about_page_v_version_subpages_sections_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_sections_locales_parent_i_idx\` ON \`_about_page_v_version_subpages_sections_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`slug\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_order_idx\` ON \`_about_page_v_version_subpages\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_parent_id_idx\` ON \`_about_page_v_version_subpages\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_about_page_v_version_subpages_locales\` (
  	\`title\` text,
  	\`eyebrow\` text,
  	\`intro\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_about_page_v_version_subpages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_about_page_v_version_subpages_locales_locale_parent_id_uniq\` ON \`_about_page_v_version_subpages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_about_page_v_version_subpages_locales_parent_id_idx\` ON \`_about_page_v_version_subpages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_trust_badges\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`abbr\` text NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_trust_badges_order_idx\` ON \`site_settings_trust_badges\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_trust_badges_parent_id_idx\` ON \`site_settings_trust_badges\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_company_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`label\` text NOT NULL,
  	\`detail\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_company_stats_order_idx\` ON \`site_settings_company_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_company_stats_parent_id_idx\` ON \`site_settings_company_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_trust_badges\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`abbr\` text NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_trust_badges_order_idx\` ON \`_site_settings_v_version_trust_badges\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_trust_badges_parent_id_idx\` ON \`_site_settings_v_version_trust_badges\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_company_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`label\` text NOT NULL,
  	\`detail\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_company_stats_order_idx\` ON \`_site_settings_v_version_company_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_company_stats_parent_id_idx\` ON \`_site_settings_v_version_company_stats\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`about_page_locales\` ADD \`planners_note\` text;`)
  await db.run(sql`ALTER TABLE \`_about_page_v_locales\` ADD \`version_planners_note\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`about_page_co_founders\`;`)
  await db.run(sql`DROP TABLE \`about_page_co_founders_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_guides\`;`)
  await db.run(sql`DROP TABLE \`about_page_guides_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_body\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_body_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_bullets\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_bullets_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_cards\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_cards_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_sections_locales\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages\`;`)
  await db.run(sql`DROP TABLE \`about_page_subpages_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_co_founders\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_co_founders_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_guides\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_guides_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_body\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_body_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_bullets\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_bullets_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_cards\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_cards_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_sections_locales\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages\`;`)
  await db.run(sql`DROP TABLE \`_about_page_v_version_subpages_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_trust_badges\`;`)
  await db.run(sql`DROP TABLE \`site_settings_company_stats\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_trust_badges\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_company_stats\`;`)
  await db.run(sql`ALTER TABLE \`about_page_locales\` DROP COLUMN \`planners_note\`;`)
  await db.run(sql`ALTER TABLE \`_about_page_v_locales\` DROP COLUMN \`version_planners_note\`;`)
}
