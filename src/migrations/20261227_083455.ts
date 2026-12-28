import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`treks_major_attractions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`altitude\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_major_attractions_order_idx\` ON \`treks_major_attractions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_major_attractions_parent_id_idx\` ON \`treks_major_attractions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_major_attractions_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_major_attractions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_major_attractions_locales_locale_parent_id_unique\` ON \`treks_major_attractions_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_major_attractions_locales_parent_id_idx\` ON \`treks_major_attractions_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_useful_info\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`treks_useful_info_order_idx\` ON \`treks_useful_info\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`treks_useful_info_parent_id_idx\` ON \`treks_useful_info\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`treks_useful_info_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tip\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`treks_useful_info\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`treks_useful_info_locales_locale_parent_id_unique\` ON \`treks_useful_info_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`treks_useful_info_locales_parent_id_idx\` ON \`treks_useful_info_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_major_attractions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`altitude\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_major_attractions_order_idx\` ON \`_treks_v_version_major_attractions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_major_attractions_parent_id_idx\` ON \`_treks_v_version_major_attractions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_major_attractions_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_major_attractions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_major_attractions_locales_locale_parent_id_\` ON \`_treks_v_version_major_attractions_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_major_attractions_locales_parent_id_idx\` ON \`_treks_v_version_major_attractions_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_useful_info\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_treks_v_version_useful_info_order_idx\` ON \`_treks_v_version_useful_info\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_useful_info_parent_id_idx\` ON \`_treks_v_version_useful_info\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_treks_v_version_useful_info_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tip\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_treks_v_version_useful_info\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_treks_v_version_useful_info_locales_locale_parent_id_unique\` ON \`_treks_v_version_useful_info_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_treks_v_version_useful_info_locales_parent_id_idx\` ON \`_treks_v_version_useful_info_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_major_attractions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`altitude\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_major_attractions_order_idx\` ON \`tours_major_attractions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_major_attractions_parent_id_idx\` ON \`tours_major_attractions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_major_attractions_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_major_attractions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_major_attractions_locales_locale_parent_id_unique\` ON \`tours_major_attractions_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_major_attractions_locales_parent_id_idx\` ON \`tours_major_attractions_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_useful_info\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`tours_useful_info_order_idx\` ON \`tours_useful_info\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`tours_useful_info_parent_id_idx\` ON \`tours_useful_info\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`tours_useful_info_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tip\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`tours_useful_info\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`tours_useful_info_locales_locale_parent_id_unique\` ON \`tours_useful_info_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`tours_useful_info_locales_parent_id_idx\` ON \`tours_useful_info_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_major_attractions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`altitude\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_major_attractions_order_idx\` ON \`_tours_v_version_major_attractions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_major_attractions_parent_id_idx\` ON \`_tours_v_version_major_attractions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_major_attractions_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_major_attractions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_major_attractions_locales_locale_parent_id_\` ON \`_tours_v_version_major_attractions_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_major_attractions_locales_parent_id_idx\` ON \`_tours_v_version_major_attractions_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_useful_info\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_tours_v_version_useful_info_order_idx\` ON \`_tours_v_version_useful_info\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_useful_info_parent_id_idx\` ON \`_tours_v_version_useful_info\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_tours_v_version_useful_info_locales\` (
  	\`title\` text,
  	\`description\` text,
  	\`tip\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_tours_v_version_useful_info\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`_tours_v_version_useful_info_locales_locale_parent_id_unique\` ON \`_tours_v_version_useful_info_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_tours_v_version_useful_info_locales_parent_id_idx\` ON \`_tours_v_version_useful_info_locales\` (\`_parent_id\`);`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`company_name\` text DEFAULT 'The Next Horizon Trails' NOT NULL,
  	\`logo_id\` integer,
  	\`contact_is_placeholder\` integer DEFAULT true,
  	\`contact_email\` text NOT NULL,
  	\`contact_phone\` text,
  	\`contact_whatsapp\` text,
  	\`contact_map_url\` text,
  	\`trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners',
  	\`design_template_theme_preset\` text DEFAULT 'classic-himalayan',
  	\`design_template_trip_layout\` text DEFAULT 'classic-sidebar',
  	\`design_template_itinerary_format\` text DEFAULT 'detailed-accordion',
  	\`design_template_itinerary_photo_rule\` text DEFAULT 'complete-only',
  	\`design_template_card_density\` text DEFAULT 'standard',
  	\`trip_detail_booking_ribbon\` text DEFAULT 'Private & Group',
  	\`trip_detail_price_subline\` text DEFAULT 'All Inclusive',
  	\`trip_detail_primary_cta_label\` text DEFAULT 'Check Availability',
  	\`trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry',
  	\`trip_detail_customize_label\` text DEFAULT 'Customize Trip',
  	\`trip_detail_download_label\` text DEFAULT 'Download PDF',
  	\`default_seo_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "company_name", "logo_id", "contact_is_placeholder", "contact_email", "contact_phone", "contact_whatsapp", "contact_map_url", "trust_badges_title", "design_template_theme_preset", "design_template_trip_layout", "design_template_itinerary_format", "design_template_itinerary_photo_rule", "design_template_card_density", "trip_detail_booking_ribbon", "trip_detail_price_subline", "trip_detail_primary_cta_label", "trip_detail_secondary_cta_label", "trip_detail_customize_label", "trip_detail_download_label", "default_seo_image_id", "updated_at", "created_at") SELECT "id", "company_name", "logo_id", "contact_is_placeholder", "contact_email", "contact_phone", "contact_whatsapp", "contact_map_url", "trust_badges_title", "design_template_theme_preset", "design_template_trip_layout", "design_template_itinerary_format", "design_template_itinerary_photo_rule", "design_template_card_density", "trip_detail_booking_ribbon", "trip_detail_price_subline", "trip_detail_primary_cta_label", "trip_detail_secondary_cta_label", "trip_detail_customize_label", "trip_detail_download_label", "default_seo_image_id", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_default_seo_default_seo_image_idx\` ON \`site_settings\` (\`default_seo_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new__site_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_company_name\` text DEFAULT 'The Next Horizon Trails' NOT NULL,
  	\`version_logo_id\` integer,
  	\`version_contact_is_placeholder\` integer DEFAULT true,
  	\`version_contact_email\` text NOT NULL,
  	\`version_contact_phone\` text,
  	\`version_contact_whatsapp\` text,
  	\`version_contact_map_url\` text,
  	\`version_trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners',
  	\`version_design_template_theme_preset\` text DEFAULT 'classic-himalayan',
  	\`version_design_template_trip_layout\` text DEFAULT 'classic-sidebar',
  	\`version_design_template_itinerary_format\` text DEFAULT 'detailed-accordion',
  	\`version_design_template_itinerary_photo_rule\` text DEFAULT 'complete-only',
  	\`version_design_template_card_density\` text DEFAULT 'standard',
  	\`version_trip_detail_booking_ribbon\` text DEFAULT 'Private & Group',
  	\`version_trip_detail_price_subline\` text DEFAULT 'All Inclusive',
  	\`version_trip_detail_primary_cta_label\` text DEFAULT 'Check Availability',
  	\`version_trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry',
  	\`version_trip_detail_customize_label\` text DEFAULT 'Customize Trip',
  	\`version_trip_detail_download_label\` text DEFAULT 'Download PDF',
  	\`version_default_seo_image_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`version_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__site_settings_v\`("id", "version_company_name", "version_logo_id", "version_contact_is_placeholder", "version_contact_email", "version_contact_phone", "version_contact_whatsapp", "version_contact_map_url", "version_trust_badges_title", "version_design_template_theme_preset", "version_design_template_trip_layout", "version_design_template_itinerary_format", "version_design_template_itinerary_photo_rule", "version_design_template_card_density", "version_trip_detail_booking_ribbon", "version_trip_detail_price_subline", "version_trip_detail_primary_cta_label", "version_trip_detail_secondary_cta_label", "version_trip_detail_customize_label", "version_trip_detail_download_label", "version_default_seo_image_id", "version_updated_at", "version_created_at", "created_at", "updated_at") SELECT "id", "version_company_name", "version_logo_id", "version_contact_is_placeholder", "version_contact_email", "version_contact_phone", "version_contact_whatsapp", "version_contact_map_url", "version_trust_badges_title", "version_design_template_theme_preset", "version_design_template_trip_layout", "version_design_template_itinerary_format", "version_design_template_itinerary_photo_rule", "version_design_template_card_density", "version_trip_detail_booking_ribbon", "version_trip_detail_price_subline", "version_trip_detail_primary_cta_label", "version_trip_detail_secondary_cta_label", "version_trip_detail_customize_label", "version_trip_detail_download_label", "version_default_seo_image_id", "version_updated_at", "version_created_at", "created_at", "updated_at" FROM \`_site_settings_v\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__site_settings_v\` RENAME TO \`_site_settings_v\`;`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_version_logo_idx\` ON \`_site_settings_v\` (\`version_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_default_seo_version_default_seo_idx\` ON \`_site_settings_v\` (\`version_default_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_created_at_idx\` ON \`_site_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_updated_at_idx\` ON \`_site_settings_v\` (\`updated_at\`);`)
  await db.run(sql`ALTER TABLE \`trip_categories_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`treks_itinerary_locales\` ADD \`activity\` text;`)
  await db.run(sql`ALTER TABLE \`treks_itinerary_locales\` ADD \`scenery\` text;`)
  await db.run(sql`ALTER TABLE \`treks_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_itinerary_locales\` ADD \`activity\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_itinerary_locales\` ADD \`scenery\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`tours_itinerary_locales\` ADD \`activity\` text;`)
  await db.run(sql`ALTER TABLE \`tours_itinerary_locales\` ADD \`scenery\` text;`)
  await db.run(sql`ALTER TABLE \`tours_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_itinerary_locales\` ADD \`activity\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_itinerary_locales\` ADD \`scenery\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours_faqs\` ADD \`category\` text;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v_version_faqs\` ADD \`category\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`treks_major_attractions\`;`)
  await db.run(sql`DROP TABLE \`treks_major_attractions_locales\`;`)
  await db.run(sql`DROP TABLE \`treks_useful_info\`;`)
  await db.run(sql`DROP TABLE \`treks_useful_info_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_major_attractions\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_major_attractions_locales\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_useful_info\`;`)
  await db.run(sql`DROP TABLE \`_treks_v_version_useful_info_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_major_attractions\`;`)
  await db.run(sql`DROP TABLE \`tours_major_attractions_locales\`;`)
  await db.run(sql`DROP TABLE \`tours_useful_info\`;`)
  await db.run(sql`DROP TABLE \`tours_useful_info_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_major_attractions\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_major_attractions_locales\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_useful_info\`;`)
  await db.run(sql`DROP TABLE \`_tours_v_version_useful_info_locales\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`company_name\` text DEFAULT 'The Next Horizon' NOT NULL,
  	\`logo_id\` integer,
  	\`contact_is_placeholder\` integer DEFAULT true,
  	\`contact_email\` text NOT NULL,
  	\`contact_phone\` text,
  	\`contact_whatsapp\` text,
  	\`contact_map_url\` text,
  	\`trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners',
  	\`design_template_theme_preset\` text DEFAULT 'classic-himalayan',
  	\`design_template_trip_layout\` text DEFAULT 'classic-sidebar',
  	\`design_template_itinerary_format\` text DEFAULT 'detailed-accordion',
  	\`design_template_itinerary_photo_rule\` text DEFAULT 'complete-only',
  	\`design_template_card_density\` text DEFAULT 'standard',
  	\`trip_detail_booking_ribbon\` text DEFAULT 'Private & Group',
  	\`trip_detail_price_subline\` text DEFAULT 'All Inclusive',
  	\`trip_detail_primary_cta_label\` text DEFAULT 'Check Availability',
  	\`trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry',
  	\`trip_detail_customize_label\` text DEFAULT 'Customize Trip',
  	\`trip_detail_download_label\` text DEFAULT 'Download PDF',
  	\`default_seo_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "company_name", "logo_id", "contact_is_placeholder", "contact_email", "contact_phone", "contact_whatsapp", "contact_map_url", "trust_badges_title", "design_template_theme_preset", "design_template_trip_layout", "design_template_itinerary_format", "design_template_itinerary_photo_rule", "design_template_card_density", "trip_detail_booking_ribbon", "trip_detail_price_subline", "trip_detail_primary_cta_label", "trip_detail_secondary_cta_label", "trip_detail_customize_label", "trip_detail_download_label", "default_seo_image_id", "updated_at", "created_at") SELECT "id", "company_name", "logo_id", "contact_is_placeholder", "contact_email", "contact_phone", "contact_whatsapp", "contact_map_url", "trust_badges_title", "design_template_theme_preset", "design_template_trip_layout", "design_template_itinerary_format", "design_template_itinerary_photo_rule", "design_template_card_density", "trip_detail_booking_ribbon", "trip_detail_price_subline", "trip_detail_primary_cta_label", "trip_detail_secondary_cta_label", "trip_detail_customize_label", "trip_detail_download_label", "default_seo_image_id", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_default_seo_default_seo_image_idx\` ON \`site_settings\` (\`default_seo_image_id\`);`)
  await db.run(sql`CREATE TABLE \`__new__site_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_company_name\` text DEFAULT 'The Next Horizon' NOT NULL,
  	\`version_logo_id\` integer,
  	\`version_contact_is_placeholder\` integer DEFAULT true,
  	\`version_contact_email\` text NOT NULL,
  	\`version_contact_phone\` text,
  	\`version_contact_whatsapp\` text,
  	\`version_contact_map_url\` text,
  	\`version_trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners',
  	\`version_design_template_theme_preset\` text DEFAULT 'classic-himalayan',
  	\`version_design_template_trip_layout\` text DEFAULT 'classic-sidebar',
  	\`version_design_template_itinerary_format\` text DEFAULT 'detailed-accordion',
  	\`version_design_template_itinerary_photo_rule\` text DEFAULT 'complete-only',
  	\`version_design_template_card_density\` text DEFAULT 'standard',
  	\`version_trip_detail_booking_ribbon\` text DEFAULT 'Private & Group',
  	\`version_trip_detail_price_subline\` text DEFAULT 'All Inclusive',
  	\`version_trip_detail_primary_cta_label\` text DEFAULT 'Check Availability',
  	\`version_trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry',
  	\`version_trip_detail_customize_label\` text DEFAULT 'Customize Trip',
  	\`version_trip_detail_download_label\` text DEFAULT 'Download PDF',
  	\`version_default_seo_image_id\` integer,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`version_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_default_seo_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new__site_settings_v\`("id", "version_company_name", "version_logo_id", "version_contact_is_placeholder", "version_contact_email", "version_contact_phone", "version_contact_whatsapp", "version_contact_map_url", "version_trust_badges_title", "version_design_template_theme_preset", "version_design_template_trip_layout", "version_design_template_itinerary_format", "version_design_template_itinerary_photo_rule", "version_design_template_card_density", "version_trip_detail_booking_ribbon", "version_trip_detail_price_subline", "version_trip_detail_primary_cta_label", "version_trip_detail_secondary_cta_label", "version_trip_detail_customize_label", "version_trip_detail_download_label", "version_default_seo_image_id", "version_updated_at", "version_created_at", "created_at", "updated_at") SELECT "id", "version_company_name", "version_logo_id", "version_contact_is_placeholder", "version_contact_email", "version_contact_phone", "version_contact_whatsapp", "version_contact_map_url", "version_trust_badges_title", "version_design_template_theme_preset", "version_design_template_trip_layout", "version_design_template_itinerary_format", "version_design_template_itinerary_photo_rule", "version_design_template_card_density", "version_trip_detail_booking_ribbon", "version_trip_detail_price_subline", "version_trip_detail_primary_cta_label", "version_trip_detail_secondary_cta_label", "version_trip_detail_customize_label", "version_trip_detail_download_label", "version_default_seo_image_id", "version_updated_at", "version_created_at", "created_at", "updated_at" FROM \`_site_settings_v\`;`)
  await db.run(sql`DROP TABLE \`_site_settings_v\`;`)
  await db.run(sql`ALTER TABLE \`__new__site_settings_v\` RENAME TO \`_site_settings_v\`;`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_version_logo_idx\` ON \`_site_settings_v\` (\`version_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_version_default_seo_version_default_seo_idx\` ON \`_site_settings_v\` (\`version_default_seo_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_created_at_idx\` ON \`_site_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_site_settings_v_updated_at_idx\` ON \`_site_settings_v\` (\`updated_at\`);`)
  await db.run(sql`ALTER TABLE \`trip_categories_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`treks_itinerary_locales\` DROP COLUMN \`activity\`;`)
  await db.run(sql`ALTER TABLE \`treks_itinerary_locales\` DROP COLUMN \`scenery\`;`)
  await db.run(sql`ALTER TABLE \`treks_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_itinerary_locales\` DROP COLUMN \`activity\`;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_itinerary_locales\` DROP COLUMN \`scenery\`;`)
  await db.run(sql`ALTER TABLE \`_treks_v_version_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`tours_itinerary_locales\` DROP COLUMN \`activity\`;`)
  await db.run(sql`ALTER TABLE \`tours_itinerary_locales\` DROP COLUMN \`scenery\`;`)
  await db.run(sql`ALTER TABLE \`tours_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_itinerary_locales\` DROP COLUMN \`activity\`;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_itinerary_locales\` DROP COLUMN \`scenery\`;`)
  await db.run(sql`ALTER TABLE \`_tours_v_version_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours_faqs\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v_version_faqs\` DROP COLUMN \`category\`;`)
}
