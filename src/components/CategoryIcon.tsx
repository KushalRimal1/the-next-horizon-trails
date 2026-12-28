import { CATEGORY_ICON_BY_SLUG, CATEGORY_ICONS, iconForKey } from '@/lib/constants'

export function CategoryIcon({
  slug,
  icon,
  className,
}: {
  slug?: string | null
  icon?: string | null
  className?: string
}) {
  const key = iconForKey(icon)
    ? icon
    : slug
      ? CATEGORY_ICON_BY_SLUG[slug]
      : 'trekking'
  const path = (key && CATEGORY_ICONS[key]) || CATEGORY_ICONS.trekking
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={path} />
    </svg>
  )
}
