import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { MessageWidget } from '@/components/MessageWidget'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { PageMotion } from '@/components/PageMotion'
import { JsonLd } from '@/components/JsonLd'
import { PreviewBanner } from '@/components/PreviewBanner'
import { CurrencyProvider } from '@/components/CurrencyContext'
import { SavedTripsDrawer } from '@/components/SavedTripsDrawer'
import { SavedTripsProvider } from '@/components/SavedTripsContext'
import { ScrollProgress } from '@/components/ScrollProgress'
import { SeasonalAtmosphere } from '@/components/SeasonalAtmosphere'
import { getHomepage, getSettings, isPreview } from '@/lib/data'
import { absoluteUrl, siteUrl } from '@/lib/format'
import './styles.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const preview = await isPreview()
  const name = s.companyName || 'The Next Horizon Trails'
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default:
        s.defaultSeo?.title || `${name} | Epic Himalayan Treks & Authentic Nepal Adventures`,
      template: `%s | ${name}`,
    },
    description:
      s.defaultSeo?.description ||
      'Premier local trekking and tour operator in Nepal. Handcrafted Everest Base Camp treks, Annapurna circuits, scenic helicopter tours, and private tailor-made Himalayan journeys led by certified Sherpa mountain guides.',
    applicationName: name,
    robots: preview ? { index: false, follow: false } : undefined,
    openGraph: { siteName: name, locale: 'en_US', type: 'website' },
  }
}

export const viewport: Viewport = {
  themeColor: '#102e28',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, preview, home] = await Promise.all([getSettings(), isPreview(), getHomepage()])
  const c = settings.contact

  const templatePreset = settings.designTemplate?.themePreset || 'classic-himalayan'
  const cardDensity = settings.designTemplate?.cardDensity || 'standard'

  return (
    <html
      lang="en"
      className={jakarta.variable}
      data-scroll-behavior="smooth"
      data-template={templatePreset}
      data-card-density={cardDensity}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <CurrencyProvider>
          <SavedTripsProvider>
            {preview ? <PreviewBanner serverURL={siteUrl()} /> : null}
            <ScrollProgress />
            <Header settings={settings} topline={home.topline} />
            <PageMotion>{children}</PageMotion>
            <Footer settings={settings} />
            <SavedTripsDrawer />
            <SeasonalAtmosphere />
            <MessageWidget whatsapp={c?.whatsapp} companyName={settings.companyName} />
          </SavedTripsProvider>
        </CurrencyProvider>
        {!preview ? (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-MVZGL339Y9"
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-MVZGL339Y9');`}
            </Script>
          </>
        ) : null}
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': ['TravelAgency', 'Organization'],
            name: settings.companyName || 'The Next Horizon Trails',
            url: siteUrl(),
            logo:
              typeof settings.logo === 'object' && settings.logo?.url
                ? absoluteUrl(settings.logo.url)
                : absoluteUrl('/logo.png'),
            email: c?.email || 'info@thenexthorizontrails.com',
            telephone: c?.phone || '+977 9742557228',
            address: {
              '@type': 'PostalAddress',
              streetAddress: c?.address || 'Manamaiju, Kathmandu',
              addressLocality: 'Kathmandu',
              addressCountry: 'NP',
            },
            areaServed: { '@type': 'Country', name: 'Nepal' },
            sameAs:
              settings.social?.length
                ? settings.social.map((x) => x.url)
                : [
                    'https://www.facebook.com/profile.php?id=61598474211256',
                    'https://www.instagram.com/thenexthorizontrails/',
                    'https://www.tiktok.com/@thenexthorizontrails',
                  ],
          }}
        />
      </body>
    </html>
  )
}
