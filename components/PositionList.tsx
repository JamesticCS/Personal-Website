import Image from 'next/image'
import type { Position } from '@/content/experience'
import Entry from './Entry'

function Organization({ p }: { p: Position }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      {p.logo && (
        <Image
          src={p.logo}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6 rounded-sm object-contain"
        />
      )}
      <span>
        {p.url ? <a href={p.url}>{p.organization}</a> : p.organization}
        {p.location && `, ${p.location}`}
      </span>
    </span>
  )
}

export default function PositionList({ items }: { items: Position[] }) {
  return (
    <ul>
      {items.map((p) => (
        <Entry
          key={`${p.organization}-${p.dates}`}
          title={p.role}
          date={p.dates}
          subtitle={<Organization p={p} />}
        >
          {p.points.length === 1 ? (
            <p>{p.points[0]}</p>
          ) : (
            <ul className="list-disc space-y-1 pl-5">
              {p.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </Entry>
      ))}
    </ul>
  )
}
