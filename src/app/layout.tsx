import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { SmoothScroll } from "@/components/providers/SmoothScroll"
import { Loader } from "@/components/scenes/Loader"
import { ScrollProgress } from "@/components/ui/ScrollProgress"
import { SiteHeader } from "@/components/ui/SiteHeader"
import { getSiteUrl } from "@/lib/site-url"
import { site } from "@/lib/site"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-playfair",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const siteUrl = getSiteUrl()
const title = "Navalha & Co. — Corte clássico. Atitude moderna."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Navalha & Co.",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "barbearia",
    "Vila Madalena",
    "corte masculino",
    "barba",
    "navalha",
    "São Paulo",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [
      {
        url: "/images/interior.jpg",
        width: 1280,
        height: 720,
        alt: "Salão da Navalha & Co., com cadeira de couro e espelho de moldura dourada.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/images/interior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const schema = {
  "@context": "https://schema.org",
  "@type": ["HairSalon", "LocalBusiness"],
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/images/interior.jpg`,
  telephone: site.phoneE164,
  email: site.email,
  priceRange: "$$",
  currenciesAccepted: "BRL",
  paymentAccepted: "Cash, Credit Card, Pix",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [site.instagram],
  areaServed: "São Paulo",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <a className="skip-link" href="#conteudo">
          Ir para o conteúdo
        </a>
        <noscript>
          <style>{`.loader,.shave-zone,.services-pin,.compare-zone,.gallery-pin{display:none !important}.services-static,.compare-static,.gallery-static{display:block !important}`}</style>
        </noscript>
        <Loader />
        <div className="pole-rail" aria-hidden="true" />
        <SmoothScroll>
          <ScrollProgress />
          <SiteHeader />
          {children}
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  )
}
