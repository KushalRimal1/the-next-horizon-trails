import Image from 'next/image'
import { mediaSrc } from '@/lib/format'
import type { Media } from '@/payload-types'

/** Uses the uploaded logo from Admin CMS when there is one; otherwise renders /logo.png everywhere. */
export function TextLogo({ name, logo }: { name: string; sub?: string | null; logo?: Media | number | null }) {
  if (logo && typeof logo === 'object' && logo.url) {
    return <Image src={mediaSrc(logo.url)} alt={name} width={250} height={55} priority unoptimized={logo.mimeType === 'image/svg+xml'} />
  }

  return (
    <Image
      src="/logo.png"
      alt={name}
      width={280}
      height={55}
      className="brand-logo-img"
      priority
      unoptimized
    />
  )
}
