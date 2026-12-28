import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`site_settings_footer_journey_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_footer_journey_navigation_order_idx\` ON \`site_settings_footer_journey_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_footer_journey_navigation_parent_id_idx\` ON \`site_settings_footer_journey_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_page_seo\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`path\` text NOT NULL,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_page_seo_order_idx\` ON \`site_settings_page_seo\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_page_seo_parent_id_idx\` ON \`site_settings_page_seo\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_page_seo_seo_seo_og_image_idx\` ON \`site_settings_page_seo\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_page_seo_locales\` (
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_page_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_page_seo_locales_locale_parent_id_unique\` ON \`site_settings_page_seo_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_page_seo_locales_parent_id_idx\` ON \`site_settings_page_seo_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_footer_journey_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_journey_navigation_order_idx\` ON \`_site_settings_v_version_footer_journey_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_footer_journey_navigation_parent_id_idx\` ON \`_site_settings_v_version_footer_journey_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_page_seo\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`path\` text NOT NULL,
  	\`seo_og_image_id\` integer,
  	\`seo_no_index\` integer DEFAULT false,
  	\`_uuid\` text,
  	FOREIGN KEY (\`seo_og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_page_seo_order_idx\` ON \`_site_settings_v_version_page_seo\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_page_seo_parent_id_idx\` ON \`_site_settings_v_version_page_seo\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_page_seo_seo_seo_og_image_idx\` ON \`_site_settings_v_version_page_seo\` (\`seo_og_image_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_page_seo_locales\` (
  	\`seo_meta_title\` text,
  	\`seo_meta_description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_page_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_site_settings_v_version_page_seo_locales_locale_parent_id_u\` ON \`_site_settings_v_version_page_seo_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_page_seo_locales_parent_id_idx\` ON \`_site_settings_v_version_page_seo_locales\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`about_page_locales\` ADD \`mission\` text;`)
  await db.run(sql`ALTER TABLE \`_about_page_v_locales\` ADD \`version_mission\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`site_settings_footer_journey_navigation\`;`)
  await db.run(sql`DROP TABLE \`site_settings_page_seo\`;`)
  await db.run(sql`DROP TABLE \`site_settings_page_seo_locales\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_footer_journey_navigation\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_page_seo\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_page_seo_locales\`;`)
  await db.run(sql`ALTER TABLE \`about_page_locales\` DROP COLUMN \`mission\`;`)
  await db.run(sql`ALTER TABLE \`_about_page_v_locales\` DROP COLUMN \`version_mission\`;`)
}
