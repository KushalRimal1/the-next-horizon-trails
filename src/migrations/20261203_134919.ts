import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners';`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` ADD \`version_trust_badges_title\` text DEFAULT 'Accreditations, Certifications & Safety Partners';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`trust_badges_title\`;`)
  await db.run(sql`ALTER TABLE \`_site_settings_v\` DROP COLUMN \`version_trust_badges_title\`;`)
}
