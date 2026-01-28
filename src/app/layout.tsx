import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aunova - Bespoke EHR Software',
  description: 'Building customized Electronic Health Record solutions for healthcare providers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
