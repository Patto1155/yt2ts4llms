import type { Metadata } from 'next'
import './globals.css'
import { AppHeader } from './components/AppHeader'

export const metadata: Metadata = {
  title: 'YT2TS4LLMs - Video Knowledge Distillation',
  description: 'Transform YouTube videos into elegant markdown documents for LLM consumption',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AppHeader />
        {children}
      </body>
    </html>
  )
}

