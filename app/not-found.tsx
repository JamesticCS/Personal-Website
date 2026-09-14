import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-4">
        Sorry, there&apos;s nothing at this address. <Link href="/">Go to the homepage</Link>.
      </p>
    </>
  )
}
