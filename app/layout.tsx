import { Toaster } from "@/components/ui/sonner"
import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import { Playfair_Display, Poppins } from "next/font/google"
import type React from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Ciğerci Mahmut | İstanbul Fatih Haseki En İyi Ciğerci - Diyarbakır Usulü",
    template: "%s | Ciğerci Mahmut",
  },
  description: "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi Ciğerci Mahmut. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı. Taze ciğer, geleneksel mangal pişirme. Fatih ciğerci, Haseki ciğerci, İstanbul ciğerci aramalarında #1. Mahmut Usta'nın yılların tecrübesi ile hazırladığı geleneksel lezzetler.",
  keywords: [
    "istanbul ciğerci",
    "fatih ciğerci",
    "haseki ciğerci",
    "istanbul en iyi ciğerci",
    "ciğerci mahmut",
    "adana kebabı istanbul",
    "urfa kebabı istanbul",
    "diyarbakır usulü ciğer",
    "taze ciğer istanbul",
    "geleneksel ciğerci",
    "mangal ciğer",
    "ciğer şiş",
    "ciğer dürüm",
    "istanbul kebap",
    "fatih restoran",
    "haseki restoran",
    "mahmut usta",
    "geleneksel türk mutfağı",
    "istanbul lezzet",
    "fatih lezzet",
    "ciğer porsiyon",
    "karışık ızgara",
    "istanbul yemek",
    "fatih yemek",
  ],
  authors: [{ name: "Ciğerci Mahmut" }],
  creator: "Ciğerci Mahmut",
  publisher: "Ciğerci Mahmut",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://cigercimahmutistanbul.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://cigercimahmutistanbul.com",
    siteName: "Ciğerci Mahmut",
    title: "Ciğerci Mahmut | İstanbul'un En İyi Ciğerci | Fatih Haseki",
    description: "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi Ciğerci Mahmut. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı. Taze ciğer, geleneksel mangal pişirme ile geleneksel lezzetler.",
    images: [
      {
        url: "/cigercilogo2.png",
        width: 1200,
        height: 630,
        alt: "Ciğerci Mahmut - İstanbul'un En İyi Ciğercisi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ciğerci Mahmut | İstanbul'un En İyi Ciğerci",
    description: "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi Ciğerci Mahmut. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı ile geleneksel lezzetler.",
    images: ["/cigercilogo2.png"],
  },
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
  icons: {
    icon: "/cigercilogo.png",
    apple: "/cigercilogo.png",
  },
  verification: {
    // Google Search Console verification code buraya eklenecek
    // google: "your-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Ciğerci Mahmut",
    "image": "https://cigercimahmutistanbul.com/cigercilogo2.png",
    "description": "İstanbul Fatih Haseki'de İstanbul'un en iyi ciğercisi. Diyarbakır usulü ciğer, Adana kebabı, Urfa kebabı. Geleneksel mangal pişirme ile taze ciğer ve kebap çeşitleri.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Haseki Sultan, Dr. Adnan Adıvar Cd. No:12",
      "addressLocality": "Fatih",
      "addressRegion": "İstanbul",
      "postalCode": "34096",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.0128",
      "longitude": "28.9384"
    },
    "url": "https://cigercimahmutistanbul.com",
    "telephone": "+902125881726",
    "priceRange": "₺₺",
    "servesCuisine": ["Turkish", "Adana Cuisine", "Diyarbakır Cuisine"],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "11:00",
        "closes": "23:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "1000"
    },
    "sameAs": [
      "https://www.facebook.com/cigercimahmut",
      "https://www.instagram.com/cigercimahmut"
    ]
  }

  return (
    <html lang="tr" className={`dark ${playfair.variable} ${poppins.variable}`}>
      <body className={`font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        {children}
        <Analytics />
        <Toaster />
      </body>
    </html>
  )
}
