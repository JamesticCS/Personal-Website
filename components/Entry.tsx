import type { ReactNode } from 'react'

type Props = {
  title: ReactNode
  date: string
  subtitle?: ReactNode
  children?: ReactNode
}

/** One item in a list: a title with its date on the right, then details below. */
export default function Entry({ title, date, subtitle, children }: Props) {
  return (
    <li className="mb-6 last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-[0.95em] text-muted">{date}</span>
      </div>
      {subtitle && <p className="text-muted">{subtitle}</p>}
      {children && <div className="mt-1">{children}</div>}
    </li>
  )
}
