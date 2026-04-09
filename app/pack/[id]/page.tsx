import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Download, Share2, Copy, CheckCircle, Smartphone } from 'lucide-react'
import { MOCK_PACKS, formatNumber } from '@/lib/data'

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pack = MOCK_PACKS.find(p => p.id === params.id)
  if (!pack) return { title: 'Not found' }
  return {
    title: `${pack.name} sticker pack — Whamr`,
    description: pack.description,
    openGraph: { title: pack.name, description: pack.description, images: [{ url: pack.coverUrl }] },
  }
}

const PLATFORM_EXPORTS = [
  { name: 'WhatsApp', color: '#25D366', note: 'Direct install' },
  { name: 'Telegram', color: '#2AABEE', note: 'One-tap add' },
  { name: 'Signal', color: '#3A76F0', note: 'Pack link' },
  { name: 'Discord', color: '#5865F2', note: 'Server upload' },
  { name: 'iMessage', color: '#007AFF', note: 'ZIP download' },
  { name: 'Generic ZIP', color: '#555', note: 'All formats' },
]

export default function PackPage({ params }: Props) {
  const pack = MOCK_PACKS.find(p => p.id === params.id)
  if (!pack) notFound()

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 20px' }}>
      <Link href="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--clr-ink-40)', textDecoration: 'none', fontSize: 14, marginBottom: 24 }}>
        <ArrowLeft size={16} /> Back
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 32, alignItems: 'start' }}>
        {/* Left: sticker grid */}
        <div>
          <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-xl)', padding: 20, marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {pack.stickers.slice(0, 9).map(s => (
                <div key={s.id} style={{ aspectRatio: '1', background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  <img src={s.imageUrl} alt={s.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
          <p style={{ margin: 0, textAlign: 'center', fontSize: 13, color: 'var(--clr-ink-40)' }}>
            {pack.stickers.length} stickers in this pack
          </p>
        </div>

        {/* Right: info + export */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Header */}
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, letterSpacing: '-0.02em', margin: '0 0 8px' }}>{pack.name}</h1>
            <p style={{ margin: '0 0 14px', fontSize: 15, color: 'var(--clr-ink-80)' }}>{pack.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link href={`/u/${pack.creator.username}`} style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                <img src={pack.creator.avatarUrl} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--clr-ink)' }}>@{pack.creator.username}</span>
                {pack.creator.isVerified && <CheckCircle size={13} style={{ color: 'var(--clr-wham)' }} />}
              </Link>
              <span style={{ fontSize: 13, color: 'var(--clr-ink-40)' }}>·</span>
              <span style={{ fontSize: 13, color: 'var(--clr-ink-40)' }}>{formatNumber(pack.cloneCount)} installs</span>
            </div>
          </div>

          {/* Primary CTA */}
          <div style={{ background: 'var(--clr-wham)', borderRadius: 'var(--radius-lg)', padding: '20px', color: '#fff', textAlign: 'center' }}>
            <Smartphone size={28} style={{ margin: '0 auto 10px', display: 'block' }} />
            <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18 }}>Add to WhatsApp</p>
            <p style={{ margin: '0 0 16px', fontSize: 13, opacity: 0.85 }}>Installs directly — no manual steps</p>
            <button style={{ background: '#fff', color: 'var(--clr-wham)', border: 'none', borderRadius: 'var(--radius-full)', padding: '12px 28px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, cursor: 'pointer', width: '100%' }}>
              Install Pack
            </button>
          </div>

          {/* Export to other platforms */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
            <p style={{ margin: '0 0 14px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>Export to another platform</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {PLATFORM_EXPORTS.map(p => (
                <button key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'var(--clr-paper-2)', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-paper-3)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--clr-paper-2)')}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: p.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>{p.name}</p>
                    <p style={{ margin: 0, fontSize: 11, color: 'var(--clr-ink-40)' }}>{p.note}</p>
                  </div>
                  <Download size={14} style={{ color: 'var(--clr-ink-40)' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Share link */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '16px 20px', boxShadow: 'var(--shadow-card)' }}>
            <p style={{ margin: '0 0 10px', fontWeight: 600, fontSize: 14 }}>Share this pack</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1, background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-md)', padding: '8px 12px', fontSize: 12, color: 'var(--clr-ink-40)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                whamr.com/pack/{pack.id}
              </div>
              <button className="btn-wham" style={{ padding: '8px 14px', fontSize: 13 }}>
                <Copy size={13} /> Copy
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:640px) {
          .pack-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
