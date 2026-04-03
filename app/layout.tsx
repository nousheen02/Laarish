import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Laarish — Play that quietly builds their future',
    template: '%s | Laarish',
  },
  description:
    'Screen-free, profession-led learning kits that turn children\'s curiosity into real-world capability. Experiential kits for ages 0–16.',
  keywords: [
    'experiential learning kits',
    'screen-free toys',
    'profession-based learning',
    'experiential education India',
    'hands-on learning kits',
    'kids learning kits India',
  ],
  openGraph: {
    title: 'Laarish — Play that quietly builds their future',
    description: 'Screen-free, profession-led kits turning play into real-world skills.',
    url: 'https://laarish.com',
    siteName: 'Laarish',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laarish — Play that quietly builds their future',
    description: 'Screen-free, profession-led kits turning play into real-world skills.',
  },
  metadataBase: new URL('https://laarish.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
