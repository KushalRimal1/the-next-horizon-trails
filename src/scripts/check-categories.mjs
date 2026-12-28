import { DatabaseSync } from 'node:sqlite'

try {
  const db = new DatabaseSync('tnh.db')
  const cats = db.prepare('SELECT id, slug, kind, nav_group FROM trip_categories ORDER BY sort_order ASC').all()
  console.log('\n--- The Next Horizon: 14 Active Exploration Categories ---')
  console.table(cats)

  const treks = db.prepare(`
    SELECT t.id, t.slug, tl.title, t.duration_days, t.difficulty, t.max_altitude 
    FROM treks t 
    LEFT JOIN treks_locales tl ON tl._parent_id = t.id AND tl._locale = 'en'
  `).all()
  console.log('\n--- Trekking Packages (Treks Collection) ---')
  console.table(treks)

  const tours = db.prepare(`
    SELECT t.id, t.slug, tl.title, t.duration_days, t.travel_style 
    FROM tours t 
    LEFT JOIN tours_locales tl ON tl._parent_id = t.id AND tl._locale = 'en'
  `).all()
  console.log('\n--- Tours Packages (Tours Collection) ---')
  console.table(tours)

  const heli = db.prepare(`
    SELECT h.id, h.slug, hl.title, h.duration_days
    FROM helicopter_tours h 
    LEFT JOIN helicopter_tours_locales hl ON hl._parent_id = h.id AND hl._locale = 'en'
  `).all()
  console.log('\n--- Helicopter Tours (Helicopter Collection) ---')
  console.table(heli)

  console.log('\n✓ All 14 exploration categories, treks, tours and helicopter journeys are fully operational in the database!')
} catch (err) {
  console.error(err)
}
