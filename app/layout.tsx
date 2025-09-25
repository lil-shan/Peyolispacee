import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Peyolis Place - Luxury Beach Stay in Cherai, Kerala",
  description:
    "Experience luxury beachfront accommodation at Peyolis Place, Cherai Beach, Kerala. Beautiful rooms with ocean views, modern amenities, and personalized service for an unforgettable stay.",
  keywords:
    "Peyolis Place, Cherai Beach, Kerala homestay, beach accommodation, luxury stay, ocean view rooms, Kerala tourism",
  authors: [{ name: "Peyolis Place" }],
  creator: "Peyolis Place",
  publisher: "Peyolis Place",
  generator: "v0.app",
  metadataBase: new URL("https://peyolisplace.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Peyolis Place - Luxury Beach Stay in Cherai, Kerala",
    description:
      "Experience luxury beachfront accommodation at Peyolis Place, Cherai Beach, Kerala. Beautiful rooms with ocean views and modern amenities.",
    url: "https://peyolisplace.com",
    siteName: "Peyolis Place",
    images: [
      {
        url: "/images/hero-bg.jpeg",
        width: 1200,
        height: 630,
        alt: "Peyolis Place - Luxury Beach Accommodation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peyolis Place - Luxury Beach Stay in Cherai, Kerala",
    description: "Experience luxury beachfront accommodation at Peyolis Place, Cherai Beach, Kerala.",
    images: ["/images/hero-bg.jpeg"],
  },
  icons: {
    icon: [
      { url: "/images/peyolispacelogo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/peyolispacelogo.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/images/peyolispacelogo.png",
    apple: [{ url: "/images/peyolispacelogo.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LodgingBusiness",
              name: "Peyolis Place",
              description: "Luxury beachfront accommodation in Cherai Beach, Kerala",
              url: "https://peyolisplace.com",
              telephone: "+91-994-747-2658",
              email: "info@peyolisplace.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Peyolis Place Cherai Beach",
                addressLocality: "Kochi",
                addressRegion: "Kerala",
                addressCountry: "India",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "10.1632",
                longitude: "76.1790",
              },
              amenityFeature: [
                {
                  "@type": "LocationFeatureSpecification",
                  name: "24-hour reception",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Car hire",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Coffee and tea facilities",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Barbecue facilities",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Fishing equipment",
                },
                {
                  "@type": "LocationFeatureSpecification",
                  name: "Room service",
                },
              ],
              image: "https://peyolisplace.com/images/hero-bg.jpeg",
            }),
          }}
        />
      </head>
      <body className={`font-sans ${montserrat.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
