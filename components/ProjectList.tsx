import Image from 'next/image'
import type { Project } from '@/content/projects'

/** Main projects: thumbnail on the left (on top on phones), details on the right. */
export default function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul>
      {items.map((p) => (
        <li key={p.title} className="mb-8 grid gap-x-5 gap-y-3 last:mb-0 sm:grid-cols-[11rem_1fr]">
          {p.image ? (
            <a href={p.demoUrl ?? p.githubUrl} className="block max-w-[16rem] self-start sm:max-w-none">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={352}
                height={220}
                className="aspect-[16/10] w-full rounded border border-rule object-cover"
              />
            </a>
          ) : (
            <div className="hidden sm:block" />
          )}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">{p.title}</h3>
              <span className="text-[0.95em] text-muted">{p.date}</span>
            </div>
            <p className="text-muted">{p.tools}</p>
            <p className="mt-1">{p.description}</p>
            <p className="mt-1">
              <a href={p.githubUrl}>GitHub</a>
              {p.demoUrl && (
                <>
                  {' · '}
                  <a href={p.demoUrl}>Demo</a>
                </>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
