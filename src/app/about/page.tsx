import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
const PORTRAIT = {
  src: '/corey-studio-headshot.png',
  width: 1122,
  height: 1402,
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

interface Position {
  role: string
  company: string
  period: string
  highlights: Array<string>
}

const EXPERIENCE: Array<Position> = [
  {
    role: 'Software Engineer',
    company: 'Main Street Inc',
    period: 'October 2024 — Present',
    highlights: [
      'Build and maintain a full-featured enterprise CRM for financial institutions using React, TypeScript, C#/.NET, and PostgreSQL.',
      'Architect multi-tenant AWS infrastructure — Cognito auth with MFA, magic links, and proxy login; S3 behind CloudFront and WAF; containerized APIs on ECS.',
      'Implement a custom query-builder UI, dynamic attribute systems, and overnight ETL pipelines for member data ingestion and deduplication.',
      'Integrate SendGrid for transactional email with webhook analytics and unsubscribe handling.',
      'Lead a backend schema refactor from a 130-table legacy structure to a streamlined vertical-slice architecture.',
    ],
  },
  {
    role: 'Freelance SEO & Web Consultant',
    company: 'Sole Proprietor',
    period: '2023 — Present',
    highlights: [
      'Manage Google Ads (Performance Max) campaigns, keyword strategy, and A/B split testing for SMB clients.',
      'Deliver SEO audits, keyword research, and reporting with Ahrefs and Google Search Console.',
      'Configure GTM conversion tracking, and handle client quoting and invoicing independently.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'CCG',
    period: 'October 2023 — October 2024',
    highlights: [
      'Developed and maintained web applications using C#, PHP, and WebForms for dynamic HTML generation.',
      'Participated in the full SDLC — code reviews, standups, sprint planning, and release management.',
      'Collaborated with cross-functional teams within an Agile methodology.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Kukui',
    period: '2022 — 2023',
    highlights: [
      'Built and maintained client-facing web pages using HTML, CSS, and JavaScript.',
      'Delivered responsive, accessible front-end solutions for small business clients.',
    ],
  },
]

interface PriorRole {
  role: string
  company: string
  period: string
  note?: string
}

const PRIOR_CAREER: Array<PriorRole> = [
  { role: 'Sales Engineer', company: 'Kurita America', period: '2021' },
  {
    role: 'Sales Engineer',
    company: 'Nashville Chemical',
    period: '2016 — 2021',
    note: 'Grew annual sales from $190K to $670K+ over four years.',
  },
  {
    role: 'Sales Engineer',
    company: 'Triple Point Industries',
    period: '2015 — 2016',
  },
  {
    role: 'Lab Technician',
    company: 'Randolph and Associates',
    period: '2013 — 2015',
  },
]

interface Credential {
  program: string
  school: string
  period: string
}

const EDUCATION: Array<Credential> = [
  {
    program: 'Full-Stack Software Development',
    school: 'Covalence',
    period: '2020',
  },
  {
    program: 'B.S. Biology',
    school: 'Birmingham-Southern College',
    period: '2013',
  },
]

function ResumeSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-y-6 md:grid-cols-4 md:gap-x-8">
      <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
        {title}
      </h3>
      <div className="md:col-span-3">{children}</div>
    </section>
  )
}

function Experience() {
  return (
    <div className="mt-16 border-t border-zinc-100 pt-12 sm:mt-24 dark:border-zinc-700/40">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
        Experience &amp; education
      </h2>
      <div className="mt-10 space-y-12">
        <ResumeSection title="Software">
          <ol className="space-y-10">
            {EXPERIENCE.map((position) => (
              <li key={`${position.company}-${position.role}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
                    {position.role}{' '}
                    <span className="font-normal text-zinc-500 dark:text-zinc-400">
                      — {position.company}
                    </span>
                  </h4>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    {position.period}
                  </p>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {position.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-300 dark:bg-zinc-600"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </ResumeSection>

        <ResumeSection title="Before software">
          <ol className="space-y-4">
            {PRIOR_CAREER.map((position) => (
              <li
                key={`${position.company}-${position.role}`}
                className="flex flex-wrap items-baseline justify-between gap-x-4"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                    {position.role}{' '}
                    <span className="font-normal text-zinc-500 dark:text-zinc-400">
                      — {position.company}
                    </span>
                  </p>
                  {position.note && (
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {position.note}
                    </p>
                  )}
                </div>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  {position.period}
                </p>
              </li>
            ))}
          </ol>
        </ResumeSection>

        <ResumeSection title="Education">
          <ol className="space-y-4">
            {EDUCATION.map((credential) => (
              <li
                key={credential.school}
                className="flex flex-wrap items-baseline justify-between gap-x-4"
              >
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  {credential.program}{' '}
                  <span className="font-normal text-zinc-500 dark:text-zinc-400">
                    — {credential.school}
                  </span>
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                  {credential.period}
                </p>
              </li>
            ))}
          </ol>
        </ResumeSection>
      </div>
    </div>
  )
}

function DocumentIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 2.75A2.25 2.25 0 0 0 3.75 5v14A2.25 2.25 0 0 0 6 21.25h12A2.25 2.25 0 0 0 20.25 19V9.664c0-.597-.237-1.169-.659-1.591l-4.914-4.914a2.25 2.25 0 0 0-1.591-.659H6Zm7.25 2.06 4.94 4.94H14a.75.75 0 0 1-.75-.75V4.81ZM7.75 13a.75.75 0 0 1 .75-.75h7a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1-.75-.75Zm.75 3.25a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5h-4Z"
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
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover object-top dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Corey. I build software in Birmingham, Alabama.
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
            <SocialLink
              href="/Corey_DeLoach_Resume.docx"
              icon={DocumentIcon}
              className="mt-4"
            >
              Download résumé
            </SocialLink>
          </ul>
        </div>
      </div>
      <Experience />
    </Container>
  )
}
