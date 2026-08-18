import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'
import logoMainStreet from '@/images/logos/main-street.svg'
import logoCcg from '@/images/logos/ccg.svg'
import logoKukui from '@/images/logos/kukui.svg'
import logoFreelance from '@/images/logos/freelance.svg'

const PHOTOS = [
  { src: '/photos/image-1.jpg', width: 720, height: 800 },
  { src: '/photos/image-2.jpg', width: 720, height: 800 },
  { src: '/photos/image-3.jpg', width: 720, height: 800 },
  { src: '/photos/image-4.jpg', width: 720, height: 800 },
  { src: '/photos/image-5.jpg', width: 720, height: 800 },
] as const

interface SkillGroup {
  name: string
  items: Array<string>
}

const SKILL_GROUPS: Array<SkillGroup> = [
  {
    name: 'Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'PHP', 'SQL', 'HTML', 'CSS'],
  },
  {
    name: 'Frameworks & libraries',
    items: [
      'ASP.NET',
      'React',
      'Next.js',
      'Node.js',
      'Tailwind CSS',
      'TanStack Query',
      'AG Grid',
      'Entity Framework',
    ],
  },
  {
    name: 'Cloud & infrastructure',
    items: [
      'AWS Cognito',
      'RDS',
      'S3',
      'CloudFront',
      'ECS',
      'Lambda',
      'Secrets Manager',
      'Supabase',
      'Vercel',
    ],
  },
  {
    name: 'Databases',
    items: ['PostgreSQL', 'SQL Server', 'PostGIS'],
  },
  {
    name: 'Tools & practices',
    items: [
      'Git',
      'CI/CD',
      'Agile/Scrum',
      'pnpm monorepos',
      'SendGrid',
      'Google Ads',
      'Ahrefs',
      'GTM',
    ],
  },
]

const GITHUB_URL = 'https://github.com/coreydeloach'
const LINKEDIN_URL = 'https://www.linkedin.com/in/coreydeloach'

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

function Resume() {
  let resume: Array<Role> = [
    {
      company: 'Main Street Inc',
      title: 'Software Engineer',
      logo: logoMainStreet,
      start: '2024',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Freelance (Sole Proprietor)',
      title: 'SEO & Web Consultant',
      logo: logoFreelance,
      start: '2023',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'CCG',
      title: 'Software Developer',
      logo: logoCcg,
      start: '2023',
      end: '2024',
    },
    {
      company: 'Kukui',
      title: 'Software Developer',
      logo: logoKukui,
      start: '2022',
      end: '2023',
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Work</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <p className="mt-6 border-t border-zinc-100 pt-6 text-xs text-zinc-500 dark:border-zinc-700/40 dark:text-zinc-400">
        Before software: eight years as a sales engineer and lab technician in
        water treatment and specialty chemicals, 2013&ndash;2021.{' '}
        <Link
          href="/about"
          className="font-medium text-zinc-600 transition hover:text-teal-500 dark:text-zinc-300 dark:hover:text-teal-400"
        >
          More on that
        </Link>
        .
      </p>
      <Button
        href="/Corey_DeLoach_Resume.docx"
        variant="secondary"
        className="group mt-6 w-full"
      >
        Download résumé
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </div>
  )
}

function CodeBracketIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 8.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-6.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m9.25 9.75-2.5 2.25 2.5 2.25m5.5-4.5 2.5 2.25-2.5 2.25"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function Toolkit() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <CodeBracketIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Toolkit</span>
      </h2>
      <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.name}>
            <dt className="text-xs font-medium tracking-wide text-zinc-400 uppercase dark:text-zinc-500">
              {group.name}
            </dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Photos() {
  let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {PHOTOS.map((image, imageIndex) => (
          <div
            key={image.src}
            className={clsx(
              'relative w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <div className="aspect-9/10">
              <Image
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                sizes="(min-width: 640px) 18rem, 11rem"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NowBuilding() {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <span>Currently building</span>
      </h2>
      <ol className="mt-6 space-y-6">
        <li>
          <Card.Title href="/projects">
            MAYA — Hotel Revenue Management
          </Card.Title>
          <Card.Description>
            A multi-tenant SaaS pricing engine that adjusts hotel room rates in
            real time based on occupancy, pickup, and booking window. Next.js,
            Supabase, and a Node worker with Mews/Cloudbeds integrations.
          </Card.Description>
        </li>
        <li>
          <Card.Title href="/projects">
            Outrly — Wildlife Observation Platform
          </Card.Title>
          <Card.Description>
            A birds-first community app for logging sightings, mapping hotspots,
            and predicting nearby species. Built on Next.js, Supabase, and
            PostGIS with eBird ingestion. Launching in Alabama.
          </Card.Description>
        </li>
      </ol>
      <Link
        href="/projects"
        className="group mt-6 flex text-sm font-medium text-zinc-500 transition hover:text-teal-500 dark:text-zinc-400 dark:hover:text-teal-400"
      >
        See all projects
        <span aria-hidden="true" className="ml-1 transition group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Software engineer in Birmingham, Alabama.
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I’m Corey. I came to code by way of science and sales, and I’ve been
            building things ever since. By day I build a multi-tenant CRM for
            financial institutions at Main Street Inc. Nights and weekends I ship
            my own products, MAYA and Outrly, and help local businesses grow
            online. The rest of the time you’ll find me over a chessboard, on a
            pickleball or basketball court, elbow-deep in a DIY project, or
            somewhere across the world with my family.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink
              href={GITHUB_URL}
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href={LINKEDIN_URL}
              aria-label="Connect on LinkedIn"
              icon={LinkedInIcon}
            />
          </div>
        </div>
      </Container>
      <Photos />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            <NowBuilding />
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Resume />
          </div>
        </div>
      </Container>
      <Container className="mt-16 md:mt-20">
        <div className="mx-auto max-w-xl lg:max-w-none">
          <Toolkit />
        </div>
      </Container>
    </>
  )
}
