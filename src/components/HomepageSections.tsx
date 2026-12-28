import { Children, isValidElement, type ReactNode } from 'react'

export function SectionSlot({ children }: { name: string; children: ReactNode }) {
  return <>{children}</>
}

export function HomepageSections({
  settings,
  children,
}: {
  settings?: { section: string; visible?: boolean | null }[] | null
  children: ReactNode
}) {
  const slots = Children.toArray(children).filter(isValidElement<{ name: string }>)
  const configured = new Map(
    (settings || []).map((s, i) => [s.section, { index: i, visible: s.visible !== false }]),
  )
  const ordered = slots
    .map((slot, index) => ({
      slot,
      position: configured.get(slot.props.name)?.index ?? (settings?.length || 0) + index,
    }))
    .filter(({ slot }) => configured.get(slot.props.name)?.visible !== false)
    .sort((a, b) => a.position - b.position)
  return <>{ordered.map(({ slot }) => slot)}</>
}
