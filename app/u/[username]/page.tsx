import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowLeft, Grid, Star } from 'lucide-react'
import { MOCK_CREATORS, MOCK_POSTS, formatNumber } from '@/lib/data'
import ContentCard from '@/components/ContentCard'

interface Props { params: { username: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const creator = MOCK_CREATORS.find(c => c.username === params.username)
  if (!creator) return { title: 'Not found' }
  return {
    title: `${creator.displayName} (@${creator.username}) — Whamr`,
    description: creator.bio,
    openGraph: { title: creator.displayName, description: creator.bio, images: [{ url: creator.avatarUrl }] },
  }
}

export default function CreatorPage({ params }: Props) {
  const creator = MOCK_CREATORS.find(c => c.username === params.username)
  if (!creator) notFound()

  const posts = MOCK_POSTS.filter(p => p.creator.id === creator.id)
  const topPosts = [...posts].sort((a, b) => b.viralityScore - a.viralityScore).slice(0, 3)

  return (
    <div>
      <div style={{ height: 220, background: 'var(--clr-paper-2)', position: 'relative', overflow: 'hidden' }}>
        {creator.coverUrl && <img src={creator.coverUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(13,13,13,0.4) 100%)' }} />
        <div style={{ position: 'absolute', top: 16, left: 20 }}>
          <Link href="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#fff', textDecoration: 'none', fontSize: 13, background: 'rgba(13,13,13,0.4)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: 'var(--radius-full)' }}>
            <ArrowLeft size={14} /> Back
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: -48, marginBottom: 28, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <img src={creator.avatarUrl} alt={creator.displayName} style={{ width: 96, height: 96, borderRadius: '50%', border: '4px solid var(--clr-paper)', background: 'var(--clr-paper-2)', display: 'block' }} />
            {creator.isVerified && (
              <div style={{ position: 'absolute', bottom: 2, right: 2, background: '#fff', borderRadius: '50%', display: 'flex' }}>
                <CheckCircle size={22} style={{ color: 'var(--clr-wham)' }} />
              </div>
            )}
          </div>
          <div style={{ flex: 1, paddingBottom: 4, minWidth: 200 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 2 }}>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em', margin: 0 }}>{creator.displayName}</h1>
              {creator.isCreator && <span style={{ background: 'var(--clr-wham)', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, padding: '3px 10px', borderRadius: 'var(--radius-full)', letterSpacing: '0.05em' }}>CREATOR</span>}
            </div>
            <p style={{ margin: 0, color: 'var(--clr-ink-40)', fontSize: 14 }}>@{creator.username}</p>
          </div>
          <button className="btn-wham" style={{ fontSize: 14, padding: '10px 24px' }}>Follow</button>
        </div>

        <div style={{ display: 'flex', gap: 32, marginBottom: 20, flexWrap: 'wrap' }}>
          {[{ label: 'Followers', val: formatNumber(creator.followers) }, { label: 'Following', val: formatNumber(creator.following) }, { label: 'Posts', val: formatNumber(creator.posts) }].map(s => (
            <div key={s.label}>
              <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>{s.val}</p>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>{s.label}</p>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 15, color: 'var(--clr-ink-80)', lineHeight: 1.6, margin: '0 0 24px', maxWidth: 520 }}>{creator.bio}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,3fr) minmax(0,1fr)', gap: 32, alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              {[{ id: 'all', label: 'All posts' }, { id: 'top', label: 'Top this week' }].map((tab, i) => (
                <span key={tab.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 'var(--radius-full)', background: i === 0 ? 'var(--clr-ink)' : 'var(--clr-paper-2)', color: i === 0 ? '#fff' : 'var(--clr-ink-80)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                  {tab.label}
                </span>
              ))}
            </div>
            {posts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-lg)' }}>
                <p style={{ fontSize: 32, marginBottom: 8 }}>📭</p>
                <p style={{ color: 'var(--clr-ink-40)', margin: 0 }}>No posts yet.</p>
              </div>
            ) : (
              <div className="feed-grid">
                {posts.map(post => <ContentCard key={post.id} post={post} showCreator={false} />)}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '18px', boxShadow: 'var(--shadow-card)' }}>
              <p style={{ margin: '0 0 14px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>Top this week</p>
              {topPosts.length === 0 ? (
                <p style={{ color: 'var(--clr-ink-40)', fontSize: 13, margin: 0 }}>No posts yet</p>
              ) : topPosts.map((p, i) => (
                <Link key={p.id} href={`/c/${p.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', marginBottom: i < topPosts.length - 1 ? 12 : 0 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--clr-ink-40)', width: 20, flexShrink: 0 }}>{i+1}</span>
                  <img src={p.imageUrl} alt="" style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
                  <div style={{ overflow: 'hidden' }}>
                    <p style={{ margin: 0, fontSize: 12, fontWeight: 500, color: 'var(--clr-ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.caption}</p>
                    <p style={{ margin: 0, fontSize: 11, color: 'var(--clr-wham)', fontWeight: 600 }}>♥ {formatNumber(p.likes)}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-lg)', padding: '18px', color: '#fff' }}>
              <p style={{ margin: '0 0 14px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>Creator stats</p>
              {[{ label: 'Total views', val: formatNumber(posts.reduce((s, p) => s + p.views, 0)) }, { label: 'Total likes', val: formatNumber(posts.reduce((s, p) => s + p.likes, 0)) }, { label: 'Total shares', val: formatNumber(posts.reduce((s, p) => s + p.shares, 0)) }].map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{s.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
