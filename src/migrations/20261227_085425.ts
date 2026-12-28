import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`treks_locales\` ADD \`route_overview\` text;`)
  await db.run(sql`ALTER TABLE \`_treks_v_locales\` ADD \`version_route_overview\` text;`)
  await db.run(sql`ALTER TABLE \`tours_locales\` ADD \`route_overview\` text;`)
  await db.run(sql`ALTER TABLE \`_tours_v_locales\` ADD \`version_route_overview\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`treks_locales\` DROP COLUMN \`route_overview\`;`)
  await db.run(sql`ALTER TABLE \`_treks_v_locales\` DROP COLUMN \`version_route_overview\`;`)
  await db.run(sql`ALTER TABLE \`tours_locales\` DROP COLUMN \`route_overview\`;`)
  await db.run(sql`ALTER TABLE \`_tours_v_locales\` DROP COLUMN \`version_route_overview\`;`)
}
