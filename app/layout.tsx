import type { Metadata } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'

import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'Shyam Sunder Ratan Kumar - Premium Groom Ethnic Wear',
  description: 'All groom ethnic wear under one roof. Premium ethnic wear for grooms - Sherwani, Achkan, Kurta, and more.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'var(--font-poppins), sans-serif' }}>{children}</body>
    </html>
  )
}
