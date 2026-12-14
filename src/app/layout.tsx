import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { AppProvider } from '@/components/chrome/AppProvider'
import { TransitionProvider } from '@/components/chrome/TransitionProvider'
import { BodyTheme } from '@/components/chrome/BodyTheme'
import { Navbar } from '@/components/chrome/Navbar'
import { Sidebar } from '@/components/chrome/Sidebar'
import { Loader } from '@/components/chrome/Loader'
import { DustCursor } from '@/components/chrome/DustCursor'
import { PointerTracker } from '@/components/chrome/PointerTracker'

export const metadata: Metadata = {
  title: 'Aditya Gupta — Portfolio',
  description: 'B.Tech CSE (AIML) student building RAG and agentic AI applications.',
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Anton&family=Caveat:wght@600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body data-theme="light">
        <AppProvider>
          <TransitionProvider>
            <PointerTracker />
            <BodyTheme />
            <Navbar />
            <Sidebar />
            <main>{children}</main>
            <Loader />
            <DustCursor />
          </TransitionProvider>
        </AppProvider>
      </body>
    </html>
  )
}
