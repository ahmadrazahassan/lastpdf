import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'PDF Toolkit - Professional PDF Tools',
  description: 'PDF tools that feel like a product, not a website. Merge, split, compress, convert, and edit PDFs with ease.',
  keywords: ['PDF', 'converter', 'merge', 'split', 'compress', 'edit', 'tools'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
