import Link from 'next/link'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <nav aria-label="Sections" className="mb-10 border-b border-rule pb-3">
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9em] sm:gap-x-5 sm:text-[0.95em]">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="nav-link">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
