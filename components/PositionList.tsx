import type { Position } from '@/content/experience'
import Entry from './Entry'

export default function PositionList({ items }: { items: Position[] }) {
  return (
    <ul>
      {items.map((p) => (
        <Entry
          key={`${p.organization}-${p.dates}`}
          title={p.role}
          date={p.dates}
          subtitle={p.location ? `${p.organization}, ${p.location}` : p.organization}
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
