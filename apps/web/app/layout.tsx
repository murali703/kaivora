import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'KAIVORA — Every Service. One Connection.',
  description: 'Book verified home service professionals in Coimbatore. Electricians, Plumbers, AC Technicians, and more. Fast booking, real-time tracking, secure payments.',
  keywords: 'home services, electrician, plumber, AC repair, Coimbatore, Tamil Nadu',
  openGraph: {
    title: 'KAIVORA — Every Service. One Connection.',
    description: 'Book verified home service professionals in Coimbatore.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-[#F4F5F2] text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
