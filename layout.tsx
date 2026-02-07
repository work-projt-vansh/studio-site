import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PixelNest Studio - UI/UX Design, Web Development & Branding Agency India',
  description: 'Transform your digital presence with expert UI/UX design, modern web development, and complete branding. Trusted by 50+ startups and businesses across India.',
  keywords: ['UI UX design agency India', 'website development services', 'branding agency', 'SaaS design'],
  openGraph: {
    title: 'PixelNest Studio - UI/UX Design, Web Development & Branding',
    description: 'Transform your digital presence with expert design and development services.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
