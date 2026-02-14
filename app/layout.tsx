import type { Metadata } from 'next'
import { Sora, Space_Mono } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prajwal Agrawal | Data Scientist & Full-Stack Developer',
  description: 'Portfolio of Prajwal Agrawal - Aspiring Data Scientist, Full-Stack Developer, DevOps enthusiast specializing in Programming, Linux, Database, and Systems.',
  keywords: 'Prajwal Agrawal, Data Scientist, Full-Stack Developer, DevOps, Portfolio, Nepal, India',
  authors: [{ name: 'Prajwal Agrawal' }],
  openGraph: {
    title: 'Prajwal Agrawal | Data Scientist & Full-Stack Developer',
    description: 'Professional portfolio showcasing projects and skills in Data Science, Full-Stack Development, and DevOps',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sora.variable} ${spaceMono.variable}`}>
      <body className="font-sans bg-dark-bg text-white antialiased">
        {children}
      </body>
    </html>
  )
}