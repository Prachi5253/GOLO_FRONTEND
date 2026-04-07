import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GOLO - Local Deals & Experiences',
  description: 'Discover the best local deals and experiences in your city.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
