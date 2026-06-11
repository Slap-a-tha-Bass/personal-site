import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
const PORTRAIT = {
  src: '/corey-headshot.jpeg',
  width: 512,
  height: 512,
} as const

const GITHUB_URL = 'https://github.com/coreydeloach'
const LINKEDIN_URL = 'https://www.linkedin.com/in/coreydeloach'
const EMAIL = 'scdeloach16@gmail.com'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'I’m Corey DeLoach. I live in Birmingham, Alabama, where I build software for financial institutions and ship my own products on the side.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={PORTRAIT.src}
              alt="Corey DeLoach"
              width={PORTRAIT.width}
              height={PORTRAIT.height}
              sizes="(min-width: 1024px) 32rem, 20rem"
              priority
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Corey DeLoach — engineer, builder, and people person in
            Birmingham, Alabama.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              I’m a full-stack software engineer who leans front end and cares
              deeply about the architecture and data models behind a good
              product. But I’m just as much a people person as an engineer — I
              read a room about as well as I read a stack trace, and I’ve learned
              that the best software comes from actually understanding the humans
              who’ll use it. Clean code matters to me; so does clear
              communication.
            </p>
            <p>
              My path here wasn’t a straight line, and I’m glad it wasn’t. I
              earned a B.S. in Biology from Birmingham-Southern College and spent
              my early career as a sales engineer in industrial water treatment
              and specialty chemicals — years of sitting across the table from
              customers, earning trust, and figuring out what someone actually
              needs before pitching a solution. In 2020 I went all in on
              development through Covalence’s full-stack program, and that sales
              instinct still shapes how I build and collaborate today.
            </p>
            <p>
              Now I’m a software engineer at Main Street Inc, where I help build
              and maintain a full-featured enterprise CRM for financial
              institutions — React and TypeScript on the front end, C#/.NET and
              PostgreSQL on a multi-tenant AWS stack behind it. I’ve worked on
              everything from a custom query-builder UI and dynamic attribute
              systems to overnight ETL pipelines and a schema refactor that took
              a sprawling 130-table legacy structure down to a clean,
              vertical-slice design.
            </p>
            <p>
              I’m happiest when I’m building. MAYA is a rules-based revenue
              management system that dynamically prices hotel rooms; Outrly is a
              birds-first wildlife observation platform built on PostGIS and eBird
              data. I also run a small freelance practice doing SEO and
              paid-search work for local businesses — which scratches both the
              technical itch and the side of me that just likes helping people
              win.
            </p>
            <p>
              Away from the keyboard, I’m endlessly curious and a little
              competitive. I play chess, basketball, and (lately, obsessively)
              pickleball, take on more DIY projects around the house than I
              probably should, and spend as much time as I can with my family —
              including chasing down new corners of the world together. The same
              curiosity that pulls me into a new codebase pulls me onto a plane.
            </p>
            <p>
              If you’re working on something interesting — or you just want to
              talk shop, swap travel stories, or get beat at pickleball — I’d
              love to hear from you.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href={GITHUB_URL} icon={GitHubIcon}>
              Follow on GitHub
            </SocialLink>
            <SocialLink href={LINKEDIN_URL} icon={LinkedInIcon} className="mt-4">
              Connect on LinkedIn
            </SocialLink>
            <SocialLink
              href={`mailto:${EMAIL}`}
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              {EMAIL}
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
