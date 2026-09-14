import Link from 'next/link'
import type { ReactNode } from 'react'
import { profile } from '@/content/profile'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav aria-label="Site" className="mb-10 text-[0.95em]">
        <Link href="/">{profile.name}</Link>
        <span className="text-muted"> / </span>
        <Link href="/blog/">Blog</Link>
      </nav>
      {children}
    </>
  )
}
