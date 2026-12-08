import type { Metadata } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import './portfolio.css'

const body = Geist({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-grotesk', display: 'swap' })

export const metadata: Metadata = {
  title: 'Sadman Sakib | Software Developer',
  description: 'Explore Sadman Sakib’s software projects, from web and mobile apps to developer tools, systems, and infrastructure.',
  keywords: ['Sadman Sakib', 'Full Stack Developer', 'TypeScript', 'Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Software Engineer'],
  authors: [{ name: 'Sadman Sakib' }],
  creator: 'Sadman Sakib',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sadman.me',
    title: 'Sadman Sakib - Software Developer',
    description: 'Software Developer specializing in modern web technologies and scalable applications.',
    siteName: 'Sadman Sakib Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sadman Sakib - Software Developer',
    description: 'Software Developer specializing in modern web technologies and scalable applications.',
  },
}

const portraitIntro = `try{if(document.visibilityState==='visible'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-portrait-intro','')}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Before first paint: hide the portrait if the pixel intro will play, so the sharp photo never flashes first. */}
        <script dangerouslySetInnerHTML={{ __html: portraitIntro }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
