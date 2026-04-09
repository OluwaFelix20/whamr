import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', textAlign: 'center' }}>
      <div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 120, margin: '0 0 0', lineHeight: 1, letterSpacing: '-0.04em' }}>
          4<span style={{ color: 'var(--clr-wham)' }}>0</span>4
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
          This wham doesn&apos;t exist
        </h1>
        <p style={{ fontSize: 16, color: 'var(--clr-ink-80)', margin: '0 0 32px' }}>
          The content you&apos;re looking for was removed, or never existed.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-wham">
            Back to home <ArrowRight size={15} />
          </Link>
          <Link href="/explore" className="btn-outline">
            Explore whamrs
          </Link>
        </div>
      </div>
    </div>
  )
}
