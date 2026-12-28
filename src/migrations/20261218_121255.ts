import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_price_subline\` text DEFAULT 'All Inclusive';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_primary_cta_label\` text DEFAULT 'Check Availability';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_customize_label\` text DEFAULT 'Customize Trip';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trip_detail_download_label\` text DEFAULT 'Download PDF';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_price_subline\` text DEFAULT 'All Inclusive';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_primary_cta_label\` text DEFAULT 'Check Availability';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_secondary_cta_label\` text DEFAULT 'Make An Inquiry';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_customize_label\` text DEFAULT 'Customize Trip';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trip_detail_download_label\` text DEFAULT 'Download PDF';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_price_subline\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_primary_cta_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_secondary_cta_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_customize_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trip_detail_download_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_price_subline\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_primary_cta_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_secondary_cta_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_customize_label\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trip_detail_download_label\`;`)
}
