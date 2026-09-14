import { profile } from '@/content/profile'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-rule pt-4 text-sm text-muted">
      © {new Date().getFullYear()} {profile.name} · Last updated {profile.lastUpdated}
    </footer>
  )
}
