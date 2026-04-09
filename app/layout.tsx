import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Whamr — Send the wham.',
  description: 'Find the right meme, sticker, or clip for any moment and share it anywhere in one tap.',
  openGraph: {
    title: 'Whamr — Send the wham.',
    description: 'Find the right meme, sticker, or clip for any moment and share it anywhere in one tap.',
    url: 'https://whamr.com',
    siteName: 'Whamr',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whamr — Send the wham.',
    description: 'Find the right meme, sticker, or clip for any moment and share it anywhere in one tap.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
