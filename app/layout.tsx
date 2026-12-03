import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "ADSPOT EVENT | AdSpot | Premium Event Planning & Decoration Services in Kasaragod",
    template: "%s | ADSPOT EVENT"
  },
  description: "ADSPOT EVENT (AdSpot) is Kasaragod's #1 event planning and decoration company. We specialize in weddings, corporate events, birthday celebrations, floral arrangements, and luxury hampers. Transform your special moments into unforgettable experiences with AdSpot.",
  keywords: [
    "ADSPOT EVENT",
    "AdSpot",
    "AdSpot Event",
    "AdSpot Events",
    "AdSpot Kasaragod",
    "AdSpot Event Planning",
    "AdSpot Wedding",
    "AdSpot Decoration",
    "AdSpot Services",
    "AdSpot Kerala",
    "AdSpot Event Management",
    "AdSpot Corporate Events",
    "AdSpot Birthday Party",
    "AdSpot Floral",
    "AdSpot Hampers",
    "Kasaragod Event Planning",
    "Kasaragod Event Planner",
    "Wedding Decoration Kasaragod",
    "Corporate Events Kasaragod",
    "Birthday Party Kasaragod",
    "Floral Arrangements Kasaragod",
    "Event Management Kasaragod",
    "Wedding Planner Kasaragod",
    "Party Decoration Kasaragod",
    "Luxury Hampers Kasaragod",
    "Event Decorator Kasaragod",
    "Kerala Event Planning",
    "Best Event Planner Kasaragod"
  ],
  authors: [{ name: "ADSPOT EVENT" }],
  creator: "ADSPOT EVENT",
  publisher: "ADSPOT EVENT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://adspotevent.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'ADSPOT EVENT | AdSpot | Premium Event Planning & Decoration Services in Kasaragod',
    description: 'ADSPOT EVENT (AdSpot) is Kasaragod\'s #1 event planning and decoration company. We specialize in weddings, corporate events, birthday celebrations, floral arrangements, and luxury hampers.',
    siteName: 'ADSPOT EVENT',
    images: [
      {
        url: '/images/portfolio/wedding-1.jpg',
        width: 888,
        height: 664,
        alt: 'ADSPOT EVENT - Wedding Planning & Decoration in Kasaragod',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ADSPOT EVENT | AdSpot | Premium Event Planning & Decoration Services in Kasaragod',
    description: 'ADSPOT EVENT (AdSpot) is Kasaragod\'s #1 event planning and decoration company. We specialize in weddings, corporate events, birthday celebrations, floral arrangements, and luxury hampers.',
    images: ['/images/portfolio/wedding-1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Microsoft tiles */}
        <meta name="msapplication-TileColor" content="#FFC333" />
        <meta name="msapplication-TileImage" content="/android-chrome-192x192.png" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#FFC333" />

        {/* Enhanced Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "ADSPOT EVENT",
              "alternateName": ["ADSPOT EVENT", "AdSpot", "AdSpot Events", "AdSpot Kasaragod"],
              "description": "ADSPOT EVENT (AdSpot) is Kasaragod's premier event planning and decoration company specializing in weddings, corporate events, birthday celebrations, floral arrangements, and luxury hampers.",
              "url": "https://adspotevent.com",
              "telephone": "+91-7736353636",
              "additionalProperty": [
                {
                  "@type": "PropertyValue",
                  "name": "Secondary Phone",
                  "value": "+91-8907488000"
                }
              ],
              "email": "adspotadvt@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Bandichal Complex",
                "addressLocality": "Kasaragod",
                "addressRegion": "Kerala",
                "addressCountry": "IN",
                "postalCode": "671121"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "12.5031034",
                "longitude": "74.9926335"
              },
              "priceRange": "₹₹",
              "currenciesAccepted": "INR",
              "paymentAccepted": ["Cash", "Credit Card", "Bank Transfer", "UPI", "Digital Wallet"],
              "areaServed": [
                {
                "@type": "City",
                "name": "Kasaragod"
              },
                {
                  "@type": "State",
                  "name": "Kerala"
                }
              ],
              "serviceType": [
                "Wedding Planning",
                "Wedding Decoration",
                "Corporate Events",
                "Birthday Celebrations",
                "Floral Arrangements",
                "Event Decoration",
                "Luxury Hampers",
                "Event Management",
                "Party Planning"
              ],
              "logo": "https://adspotevent.com/logo/adspotlogosquare.png",
              "image": [
                "https://adspotevent.com/logo/adspotlogosquare.png",
                "https://adspotevent.com/images/portfolio/wedding-1.jpg",
                "https://adspotevent.com/images/portfolio/corporate-1.jpg",
                "https://adspotevent.com/images/portfolio/birthday-1.jpg",
                "https://adspotevent.com/images/portfolio/floral-1.jpg"
              ],
              "sameAs": [
                "https://www.instagram.com/adspot_event",
                "https://www.facebook.com/adspot.kasaragod/"
              ],
              "foundingDate": "2010",
              "slogan": "Transform your special moments into unforgettable experiences"
            })
          }}
        />
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ADSPOT EVENT",
              "alternateName": ["ADSPOT EVENT", "AdSpot", "AdSpot Events"],
              "url": "https://adspotevent.com",
              "logo": "https://adspotevent.com/logo/adspotlogosquare.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-7736353636",
                "contactType": "customer service",
                "availableLanguage": ["English", "Hindi", "Malayalam"]
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Kasaragod",
                "addressRegion": "Kerala",
                "addressCountry": "IN"
              },
              "sameAs": [
                "https://www.instagram.com/adspot_event",
                "https://www.facebook.com/adspot.kasaragod/"
              ]
            })
          }}
        />
        
        {/* Image Gallery Schema for Portfolio */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ImageGallery",
              "name": "ADSPOT EVENT Portfolio - Event Planning & Decoration in Kasaragod",
              "description": "ADSPOT EVENT portfolio showcasing wedding planning, corporate events, birthday celebrations, and floral arrangements in Kasaragod, Kerala",
              "url": "https://adspotevent.com/portfolio",
              "associatedMedia": [
                {
                  "@type": "ImageObject",
                  "url": "https://adspotevent.com/images/portfolio/wedding-1.jpg",
                  "name": "ADSPOT EVENT - Wedding Planning & Decoration in Kasaragod",
                  "description": "Beautiful wedding decoration and planning services by ADSPOT EVENT in Kasaragod",
                  "width": "1200",
                  "height": "800"
                },
                {
                  "@type": "ImageObject",
                  "url": "https://adspotevent.com/images/portfolio/corporate-1.jpg",
                  "name": "ADSPOT EVENT - Corporate Event Planning in Kasaragod",
                  "description": "Professional corporate event planning and decoration by ADSPOT EVENT in Kasaragod",
                  "width": "1200",
                  "height": "800"
                },
                {
                  "@type": "ImageObject",
                  "url": "https://adspotevent.com/images/portfolio/birthday-1.jpg",
                  "name": "ADSPOT EVENT - Birthday Party Planning in Kasaragod",
                  "description": "Creative birthday party planning and decoration by ADSPOT EVENT in Kasaragod",
                  "width": "1200",
                  "height": "800"
                },
                {
                  "@type": "ImageObject",
                  "url": "https://adspotevent.com/images/portfolio/floral-1.jpg",
                  "name": "ADSPOT EVENT - Floral Arrangements in Kasaragod",
                  "description": "Exquisite floral arrangements and decorations by ADSPOT EVENT in Kasaragod",
                  "width": "1200",
                  "height": "800"
                }
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
