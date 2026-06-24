import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import {
  Cormorant_Garamond,
  Source_Sans_3,
  Dancing_Script,
} from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  variable: '--font-source-sans',
  subsets: ['latin'],
  display: 'swap',
})

const dancingScript = Dancing_Script({
  variable: '--font-dancing-script',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ASSIST & CONFIANCE | Secrétariat Administratif et Médical à Distance',
  description:
    'Services professionnels de secrétariat administratif et médical à distance. Gestion administrative, accueil téléphonique, transcription médicale et accompagnement personnalisé pour professionnels de santé et entreprises.',
  keywords: [
    'secrétariat médical',
    'secrétariat administratif',
    'assistante virtuelle',
    'gestion administrative',
    'télésecrétariat',
  ],
  generator: 'v0.app',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${sourceSans.variable} ${dancingScript.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}