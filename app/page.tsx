import Image from 'next/image'
import Link from 'next/link'
import Section from '@/components/Section'
import Entry from '@/components/Entry'
import PositionList from '@/components/PositionList'
import { profile } from '@/content/profile'
import { projects, otherProjects } from '@/content/projects'
import { experience } from '@/content/experience'
import { teaching } from '@/content/teaching'
import { education } from '@/content/education'
import { skills } from '@/content/skills'
import { allMdxFiles } from '@/content/mdx'

// The Writing section appears once there is a post other than the hello-world one.
const writingPosts = allMdxFiles.filter((post) => post.slug !== 'hello-world')

export default function HomePage() {
  return (
    <>
      <header className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{profile.name}</h1>
          <p className="mt-2 text-lg text-muted">{profile.tagline}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <a href={`mailto:${profile.email}`}>Email</a>
            </li>
            <li>
              <a href={profile.github}>GitHub</a>
            </li>
            <li>
              <a href={profile.cv}>CV (PDF)</a>
            </li>
          </ul>
        </div>
        <Image
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          width={112}
          height={112}
          priority
          className="h-20 w-20 shrink-0 rounded object-cover sm:h-28 sm:w-28"
          style={{ objectPosition: '30% 20%' }}
        />
      </header>

      <Section id="about" title="About">
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="mb-4 last:mb-0">
            {paragraph}
          </p>
        ))}
      </Section>

      <Section id="projects" title="Projects">
        <ul>
          {projects.map((p) => (
            <Entry key={p.title} title={p.title} date={p.date} subtitle={p.tools}>
              <p>{p.description}</p>
              <p className="mt-1">
                <a href={p.githubUrl}>GitHub</a>
                {p.demoUrl && (
                  <>
                    {' · '}
                    <a href={p.demoUrl}>Demo</a>
                  </>
                )}
              </p>
            </Entry>
          ))}
        </ul>

        <h3 className="mb-2 mt-8 font-semibold">Other projects</h3>
        <ul className="space-y-1">
          {otherProjects.map((p) => (
            <li key={p.title}>
              <span className="font-semibold">{p.title}</span>: {p.summary}.{' '}
              {p.liveUrl && (
                <>
                  <a href={p.liveUrl}>Site</a>
                  {' · '}
                </>
              )}
              <a href={p.githubUrl}>GitHub</a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <PositionList items={experience} />
      </Section>

      <Section id="teaching" title="Teaching">
        <PositionList items={teaching} />
      </Section>

      <Section id="education" title="Education">
        <ul>
          {education.map((d) => (
            <Entry key={d.institution} title={d.institution} date={d.dates} subtitle={d.degree}>
              {d.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </Entry>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <p>{skills.join(', ')}</p>
      </Section>

      {writingPosts.length > 0 && (
        <Section id="writing" title="Writing">
          <ul className="space-y-1">
            {writingPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.meta.title}</Link>{' '}
                <span className="text-muted">({post.meta.date})</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="contact" title="Contact">
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </Section>
    </>
  )
}
