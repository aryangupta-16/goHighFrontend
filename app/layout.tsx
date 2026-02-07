import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

import { Footer } from '@/app/components/common/footer/Footer'
import { Header } from '@/app/components/common/header/Header'
import { ToastContainer } from '@/app/components/ui/ToastContainer'
import { PostHogWrapper, QueryProvider } from '@/app/lib/providers'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Gokredo - Adventure Treks Made Easy',
  description: 'Discover and book curated treks',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PostHogWrapper>
          <QueryProvider>
            {/* Header - hidden for admin routes (AdminLayout has its own header) */}
            <Header />

            {/* Page Content */}
            <main>{children}</main>

            {/* Footer - hidden for admin routes */}
            <Footer />

            {/* Toast Notifications */}
            <ToastContainer />
          </QueryProvider>
        </PostHogWrapper>
      </body>
    </html>
  )
}
