import type { Metadata } from 'next'
import { getSettings, isPreview } from './data'
import { buildMetadata } from './seo'

export async function pageMetadata(path: string, defaults: Metadata): Promise<Metadata> {
  const settings = await getSettings()
  const seo = settings.pageSeo?.find((page) => page.path === path)?.seo
  const result = await buildMetadata({
    title: String(defaults.title || settings.companyName),
    description: defaults.description || settings.defaultSeo?.description,
    path,
    seo,
    image: settings.defaultSeo?.image,
  })
  if (await isPreview()) result.robots = { index: false, follow: false }
  return result
}
