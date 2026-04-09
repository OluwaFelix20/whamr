import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Users, Zap, Pin, Settings } from 'lucide-react'
import { MOCK_DOJOS, MOCK_POSTS, formatNumber } from '@/lib/data'
import ContentCard from '@/components/ContentCard'

interface Props { params: { id: string } }

export default function DojoPage({ params }: Props) {
  const dojo = MOCK_DOJOS.find(d => d.id === params.id)
  if (!dojo) notFound()

  const posts = MOCK_POSTS.slice(0, 12)
  const pinned = posts[0]

  return (
    <div>
      {/* Cover */}
      <div style={{ height: 240, position: 'relative', overflow: 'hidden', background: 'var(--clr-ink)' }}>
        <img src={dojo.coverUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(13,13,13,0.7) 100%)' }} />
        <Link href="/dojos" style={{ position: 'absolute', top: 16, left: 20, display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 13, background: 'rgba(0,0,0,0.35)', padding: '6px 12px', borderRadius: 'var(--radius-full)', backdropFilter: 'blur(8px)' }}>
          <ArrowLeft size={14} /> All Dojos
        </Link>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}>
        {/* Dojo header */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', marginTop: -36, marginBottom: 28, flexWrap: 'wrap' }}>
          <img src={dojo.avatarUrl} alt={dojo.name} style={{ width: 72, height: 72, borderRadius: 'var(--radius-md)', border: '4px solid var(--clr-paper)', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em', margin: '0 0 4px' }}>{dojo.name}</h1>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--clr-ink-80)' }}>{dojo.description}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 16, background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-md)', padding: '8px 16px' }}>
              <span style={{ fontSize: 13, color: 'var(--clr-ink-80)', display: 'flex', alignItems: 'center', gap: 5 }}><Users size={13} />{formatNumber(dojo.members)} members</span>
              <span style={{ fontSize: 13, color: 'var(--clr-ink-80)', display: 'flex', alignItems: 'center', gap: 5 }}><Zap size={13} />{formatNumber(dojo.posts)} posts</span>
            </div>
            <button className="btn-wham" style={{ padding: '10px 20px', fontSize: 14 }}>Join Dojo</button>
            <button className="btn-outline" style={{ padding: '9px 14px', fontSize: 14 }}>
              <Settings size={15} />
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 280px', gap: 28, alignItems: 'start' }}>
          {/* Feed */}
          <div>
            {/* Pinned */}
            {pinned && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <Pin size={13} style={{ color: 'var(--clr-wham)' }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--clr-wham)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pinned</span>
                </div>
                <ContentCard post={pinned} />
              </div>
            )}

            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, margin: '0 0 16px' }}>Latest from the Dojo</h2>
            <div className="feed-grid">
              {posts.slice(1).map(p => <ContentCard key={p.id} post={p} />)}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 80 }}>
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, margin: '0 0 12px' }}>About this Dojo</p>
              <p style={{ fontSize: 13, color: 'var(--clr-ink-80)', lineHeight: 1.6, margin: '0 0 14px' }}>{dojo.description}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { label: 'Category', value: dojo.category },
                  { label: 'Visibility', value: dojo.visibility.charAt(0).toUpperCase() + dojo.visibility.slice(1) },
                  { label: 'Members', value: formatNumber(dojo.members) },
                  { label: 'Posts', value: formatNumber(dojo.posts) },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: 'var(--clr-ink-40)' }}>{label}</span>
                    <span style={{ fontWeight: 600 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-lg)', padding: '20px', color: '#fff' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, margin: '0 0 8px' }}>Invite friends</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', margin: '0 0 14px' }}>Share this link to invite people</p>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-sm)', padding: '8px 10px', fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                whamr.com/dojos/{dojo.id}
              </div>
              <button style={{ width: '100%', background: 'var(--clr-wham)', color: '#fff', border: 'none', borderRadius: 'var(--radius-full)', padding: '9px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                Copy invite link
              </button>
            </div>
          </div>
        </div>

        <div style={{ paddingBottom: 60 }} />
      </div>

      <style>{`
        @media(max-width:900px) {
          .dojo-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
