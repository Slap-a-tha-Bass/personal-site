import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - Corey DeLoach',
    default: 'Corey DeLoach - Software Engineer',
  },
  description:
    'I’m Corey DeLoach — a full-stack software engineer and people person in Birmingham, Alabama. I build enterprise CRM software, ship SaaS products like MAYA and Outrly, and spend my off-hours on chess, pickleball, DIY projects, and travel with my family.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
