import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`treks\` ADD \`content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`_treks_v\` ADD \`version_content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`tours\` ADD \`content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`_tours_v\` ADD \`version_content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` ADD \`content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` ADD \`version_content_format_override\` text DEFAULT 'inherit';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`design_template_theme_preset\` text DEFAULT 'classic-himalayan';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`design_template_trip_layout\` text DEFAULT 'classic-sidebar';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`design_template_itinerary_format\` text DEFAULT 'detailed-accordion';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`design_template_itinerary_photo_rule\` text DEFAULT 'complete-only';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`design_template_card_density\` text DEFAULT 'standard';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_design_template_theme_preset\` text DEFAULT 'classic-himalayan';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_design_template_trip_layout\` text DEFAULT 'classic-sidebar';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_design_template_itinerary_format\` text DEFAULT 'detailed-accordion';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_design_template_itinerary_photo_rule\` text DEFAULT 'complete-only';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_design_template_card_density\` text DEFAULT 'standard';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`treks\` DROP COLUMN \`content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`_treks_v\` DROP COLUMN \`version_content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`tours\` DROP COLUMN \`content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`_tours_v\` DROP COLUMN \`version_content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`helicopter_tours\` DROP COLUMN \`content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`_helicopter_tours_v\` DROP COLUMN \`version_content_format_override\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`design_template_theme_preset\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`design_template_trip_layout\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`design_template_itinerary_format\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`design_template_itinerary_photo_rule\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`design_template_card_density\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_design_template_theme_preset\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_design_template_trip_layout\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_design_template_itinerary_format\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_design_template_itinerary_photo_rule\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_design_template_card_density\`;`)
}
