import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Student Perks Canada — Free & Discounted Tools for Students',
  description:
    'Discover 50+ verified free software, discounts, and perks available to Canadian students. GitHub Student Pack, Figma, Microsoft 365, Spotify, and more.',
  keywords: [
    'student discounts canada',
    'free software students',
    'github student pack',
    'student perks',
    'campus deals',
  ],
  openGraph: {
    title: 'Student Perks Canada',
    description: 'Free & discounted tools for Canadian students',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
          }}
        />
      </body>
    </html>
  )
}
