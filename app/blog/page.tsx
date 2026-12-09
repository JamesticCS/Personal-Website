import Link from 'next/link'
import { allMdxFiles } from '@/content/mdx'

export const metadata = { title: 'Blog' }

export default function BlogPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">Blog</h1>
      <ul className="space-y-5">
        {allMdxFiles.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}/`} className="font-semibold">
              {post.meta.title}
            </Link>
            <p className="text-[0.95em] text-muted">{post.meta.date}</p>
            {post.meta.summary && <p className="mt-1">{post.meta.summary}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}
