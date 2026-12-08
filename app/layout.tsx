import type { Metadata } from 'next'
import './portfolio.css'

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
