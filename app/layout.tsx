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

// Runs before first paint, so the boot loader and the portrait intro are decided before anything is drawn.
const firstPaint = `try{var d=document.documentElement;if(document.visibilityState==='visible'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-portrait-intro','');var seen=false;try{seen=sessionStorage.getItem('ss-intro-seen')==='1';sessionStorage.setItem('ss-intro-seen','1')}catch(e){}if(!seen)d.setAttribute('data-boot','')}}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* First visit: show the boot loader from the first frame. Pixel intro: hide the sharp photo until it starts. */}
        <script dangerouslySetInnerHTML={{ __html: firstPaint }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
