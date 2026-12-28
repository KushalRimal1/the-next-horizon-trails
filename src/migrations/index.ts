import * as migration_20261028_022901_initial from './20261028_022901_initial';
import * as migration_20261030_132710_admin_management from './20261030_132710_admin_management';
import * as migration_20261030_133009_inquiry_phone from './20261030_133009_inquiry_phone';
import * as migration_20261030_135734_page_settings from './20261030_135734_page_settings';
import * as migration_20261101_052002_add_categories_newsletter from './20261101_052002_add_categories_newsletter';
import * as migration_20261203_134120 from './20261203_134120';
import * as migration_20261203_134919 from './20261203_134919';
import * as migration_20261207_095230_add_nav_media_folder from './20261207_095230_add_nav_media_folder';
import * as migration_20261215_142924_add_admin_full_controls from './20261215_142924_add_admin_full_controls';
import * as migration_20261218_120425 from './20261218_120425';
import * as migration_20261218_121255 from './20261218_121255';
import * as migration_20261218_124926 from './20261218_124926';
import * as migration_20261227_083455 from './20261227_083455';
import * as migration_20261227_085425 from './20261227_085425';

export const migrations = [
  {
    up: migration_20261028_022901_initial.up,
    down: migration_20261028_022901_initial.down,
    name: '20261028_022901_initial',
  },
  {
    up: migration_20261030_132710_admin_management.up,
    down: migration_20261030_132710_admin_management.down,
    name: '20261030_132710_admin_management',
  },
  {
    up: migration_20261030_133009_inquiry_phone.up,
    down: migration_20261030_133009_inquiry_phone.down,
    name: '20261030_133009_inquiry_phone',
  },
  {
    up: migration_20261030_135734_page_settings.up,
    down: migration_20261030_135734_page_settings.down,
    name: '20261030_135734_page_settings',
  },
  {
    up: migration_20261101_052002_add_categories_newsletter.up,
    down: migration_20261101_052002_add_categories_newsletter.down,
    name: '20261101_052002_add_categories_newsletter',
  },
  {
    up: migration_20261203_134120.up,
    down: migration_20261203_134120.down,
    name: '20261203_134120',
  },
  {
    up: migration_20261203_134919.up,
    down: migration_20261203_134919.down,
    name: '20261203_134919',
  },
  {
    up: migration_20261207_095230_add_nav_media_folder.up,
    down: migration_20261207_095230_add_nav_media_folder.down,
    name: '20261207_095230_add_nav_media_folder',
  },
  {
    up: migration_20261215_142924_add_admin_full_controls.up,
    down: migration_20261215_142924_add_admin_full_controls.down,
    name: '20261215_142924_add_admin_full_controls',
  },
  {
    up: migration_20261218_120425.up,
    down: migration_20261218_120425.down,
    name: '20261218_120425',
  },
  {
    up: migration_20261218_121255.up,
    down: migration_20261218_121255.down,
    name: '20261218_121255',
  },
  {
    up: migration_20261218_124926.up,
    down: migration_20261218_124926.down,
    name: '20261218_124926',
  },
  {
    up: migration_20261227_083455.up,
    down: migration_20261227_083455.down,
    name: '20261227_083455',
  },
  {
    up: migration_20261227_085425.up,
    down: migration_20261227_085425.down,
    name: '20261227_085425'
  },
];
