import { type Metadata } from 'next'
import Image, { type ImageProps } from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import logoMaya from '@/images/logos/maya.svg'
import logoOutrly from '@/images/logos/outrly.svg'
import logoCrm from '@/images/logos/crm.svg'
import logoSeo from '@/images/logos/seo.svg'

interface Project {
  name: string
  description: string
  logo: ImageProps['src']
  stack: string
  tag: string
}

const projects: Array<Project> = [
  {
    name: 'MAYA — Hotel Revenue Management',
    description:
      'A rules-based revenue management system that dynamically prices hotel rooms from real-time occupancy, pickup, and booking-window data. Multi-tenant SaaS with row-level security, a Node worker that evaluates pricing rules every five minutes, PMS integrations (Mews, Cloudbeds), and a simulation mode for dry runs.',
    logo: logoMaya,
    stack: 'Next.js · TypeScript · Supabase · Node worker',
    tag: 'Personal SaaS',
  },
  {
    name: 'Outrly — Wildlife Observation Platform',
    description:
      'A birds-first community platform for logging sightings, confirming others’ observations, mapping hotspots, and getting nearby-species alerts. An observation-first data model on PostGIS with explicit source reliability, a prediction layer for species likelihood, and eBird ingestion as baseline coverage. Launching in Alabama, designed for national scale.',
    logo: logoOutrly,
    stack: 'Next.js · Supabase · PostGIS · eBird API',
    tag: 'Personal SaaS',
  },
  {
    name: 'Enterprise CRM — Main Street Inc',
    description:
      'A full-featured CRM for financial institutions: contacts, opportunities, tasks, and communications for relationship managers. I work across a custom query-builder UI, dynamic attribute systems, overnight ETL with member deduplication, SendGrid email analytics, and a multi-tenant AWS stack with Cognito auth — plus a schema refactor from 130 legacy tables to a clean vertical-slice design.',
    logo: logoCrm,
    stack: 'React · TypeScript · C#/.NET · PostgreSQL · AWS',
    tag: 'Day job',
  },
  {
    name: 'SEO & Web Consulting',
    description:
      'Freelance SEO strategy and paid-search management for small and mid-sized businesses. Full-service: Google Ads (Performance Max) setup and split testing, SEO audits and keyword research in Ahrefs, GTM conversion tracking, and professional client reporting — handled end-to-end from scoping to invoicing.',
    logo: logoSeo,
    stack: 'Google Ads · Ahrefs · GTM · Search Console',
    tag: 'Freelance',
  },
]

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Software I build at work and on my own — enterprise platforms, SaaS products, and client web work.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Things I’ve built — at work and on my own."
      intro="I like wearing a lot of hats. My work spans an enterprise CRM I help build full time, a couple of SaaS products I design and ship solo, and freelance web and SEO work for local businesses. Different problems, same thread: understand the people involved, then build something that genuinely helps. Here are the projects I’m most invested in right now."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt=""
                className="h-8 w-8"
                unoptimized
              />
            </div>
            <p className="relative z-10 mt-6 text-xs font-medium tracking-wide text-teal-600 uppercase dark:text-teal-400">
              {project.tag}
            </p>
            <h2 className="mt-1 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              {project.name}
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 text-sm font-medium text-zinc-400 dark:text-zinc-500">
              {project.stack}
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
