import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Julia Sánchez | CMO & Marketing Director B2B SaaS',
  description: 'Fractional CMO for B2B SaaS companies. 9+ years scaling teams and reducing CAC across Iberia, Italy & LATAM.',
  keywords: 'CMO, Marketing Director, B2B SaaS, Growth, Fractional CMO',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
