import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const _playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mynke | Tecnologia Têxtil Premium - 50% Mais Barato',
  description: 'Camisetas com tecnologia premium. Não amassa, anti-odor, dura anos. Tencel R$90 | Aeroshield R$60. Mesma qualidade das marcas de R$150.',
  generator: 'v0.app',
  keywords: ['camiseta premium', 'tecnologia têxtil', 'tencel', 'anti-odor', 'não amassa', 'moda sustentável'],
  authors: [{ name: 'Mynke' }],
  openGraph: {
    title: 'Mynke | Tecnologia Têxtil Premium',
    description: 'Camisetas com tecnologia premium. Não amassa, anti-odor, dura anos.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mynke | Tecnologia Têxtil Premium',
    description: 'Camisetas com tecnologia premium. Não amassa, anti-odor, dura anos.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f3ef' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1815' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
