import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`site_settings_header_navigation_sections_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_header_navigation_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_sections_items_order_idx\` ON \`site_settings_header_navigation_sections_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_sections_items_parent_id_idx\` ON \`site_settings_header_navigation_sections_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_header_navigation_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_header_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_sections_order_idx\` ON \`site_settings_header_navigation_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_sections_parent_id_idx\` ON \`site_settings_header_navigation_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_header_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`tagline\` text,
  	\`cta_label\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_order_idx\` ON \`site_settings_header_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_header_navigation_parent_id_idx\` ON \`site_settings_header_navigation\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_header_navigation_sections_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_header_navigation_sections\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_sections_items_order_idx\` ON \`_site_settings_v_version_header_navigation_sections_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_sections_items_parent_id_idx\` ON \`_site_settings_v_version_header_navigation_sections_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_header_navigation_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v_version_header_navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_sections_order_idx\` ON \`_site_settings_v_version_header_navigation_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_sections_parent_id_idx\` ON \`_site_settings_v_version_header_navigation_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_site_settings_v_version_header_navigation\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`tagline\` text,
  	\`cta_label\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_site_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_order_idx\` ON \`_site_settings_v_version_header_navigation\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_header_navigation_parent_id_idx\` ON \`_site_settings_v_version_header_navigation\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`media\` ADD \`folder\` text DEFAULT 'general';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`site_settings_header_navigation_sections_items\`;`)
  await db.run(sql`DROP TABLE \`site_settings_header_navigation_sections\`;`)
  await db.run(sql`DROP TABLE \`site_settings_header_navigation\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_header_navigation_sections_items\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_header_navigation_sections\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v_version_header_navigation\`;`)
  await db.run(sql`ALTER TABLE \`media\` DROP COLUMN \`folder\`;`)
}
