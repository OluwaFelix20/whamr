import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Heart, MessageCircle, Share2, Download, Zap, ArrowLeft, CheckCircle } from 'lucide-react'
import { MOCK_POSTS, MOCK_CREATORS, formatNumber, timeAgo } from '@/lib/data'
import ContentCard from '@/components/ContentCard'

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = MOCK_POSTS.find(p => p.id === params.id)
  if (!post) return { title: 'Not found' }
  return {
    title: `${post.caption} — Whamr`,
    description: `Shared by @${post.creator.username} on Whamr`,
    openGraph: {
      title: post.caption,
      description: `Shared by @${post.creator.username} on Whamr`,
      images: [{ url: post.imageUrl }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.caption,
      images: [post.imageUrl],
    },
  }
}

export default function PostPage({ params }: Props) {
  const post = MOCK_POSTS.find(p => p.id === params.id)
  if (!post) notFound()

  const related = MOCK_POSTS
    .filter(p => p.id !== post.id && p.tags.some(t => post.tags.includes(t)))
    .slice(0, 8)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 20px' }}>
      {/* Back */}
      <Link href="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--clr-ink-40)', textDecoration: 'none', fontSize: 14, marginBottom: 24 }}>
        <ArrowLeft size={16} /> Back to explore
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)', gap: 32, alignItems: 'start' }}>
          {/* Image */}
          <div>
            <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-card)', position: 'relative' }}>
              <img src={post.imageUrl} alt={post.caption} style={{ width: '100%', display: 'block' }} />
              {post.isViral && (
                <div style={{ position: 'absolute', top: 16, left: 16 }}>
                  <span className="wham-badge" style={{ fontSize: 12, padding: '5px 12px' }}><Zap size={12} />Going Viral</span>
                </div>
              )}
            </div>

            {/* Engagement bar */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {[
                { icon: <Heart size={18} />, label: formatNumber(post.likes), color: 'var(--clr-wham)' },
                { icon: <MessageCircle size={18} />, label: formatNumber(post.comments), color: 'var(--clr-ink)' },
                { icon: <Share2 size={18} />, label: formatNumber(post.shares), color: 'var(--clr-violet)' },
              ].map(({ icon, label, color }) => (
                <button key={label} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '10px', background: '#fff', border: '1px solid var(--clr-paper-3)', borderRadius: 'var(--radius-md)', cursor: 'pointer', color, fontWeight: 600, fontFamily: 'var(--font-display)', fontSize: 15, transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-paper-2)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
                >
                  {icon} {label}
                </button>
              ))}
              <button className="btn-wham" style={{ flex: 2, justifyContent: 'center' }}>
                <Download size={18} /> Download
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Creator */}
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
              <Link href={`/u/${post.creator.username}`} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <img src={post.creator.avatarUrl} alt="" style={{ width: 52, height: 52, borderRadius: '50%', outline: post.creator.isVerified ? '2.5px solid var(--clr-wham)' : 'none', outlineOffset: 2 }} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--clr-ink)' }}>{post.creator.displayName}</p>
                    {post.creator.isVerified && <CheckCircle size={14} style={{ color: 'var(--clr-wham)' }} />}
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>@{post.creator.username}</p>
                </div>
              </Link>
              <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--clr-ink-80)', lineHeight: 1.5 }}>{post.creator.bio}</p>
              <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
                <div><p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700 }}>{formatNumber(post.creator.followers)}</p><p style={{ margin: 0, fontSize: 11, color: 'var(--clr-ink-40)' }}>followers</p></div>
                <div><p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700 }}>{formatNumber(post.creator.posts)}</p><p style={{ margin: 0, fontSize: 11, color: 'var(--clr-ink-40)' }}>posts</p></div>
              </div>
              <button className="btn-wham" style={{ width: '100%', justifyContent: 'center', fontSize: 14, padding: '10px' }}>Follow</button>
            </div>

            {/* Details */}
            <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
              <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>{post.caption}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {post.tags.map(tag => (
                  <Link key={tag} href={`/explore?tag=${tag}`} className="tag-pill">#{tag}</Link>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--clr-ink-40)' }}>Views</span>
                  <span style={{ fontWeight: 600 }}>{formatNumber(post.views)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--clr-ink-40)' }}>Virality score</span>
                  <span style={{ fontWeight: 600, color: 'var(--clr-wham)' }}>{post.viralityScore.toFixed(1)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--clr-ink-40)' }}>Posted</span>
                  <span style={{ fontWeight: 600 }}>{timeAgo(post.createdAt)} ago</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--clr-ink-40)' }}>Type</span>
                  <span style={{ fontWeight: 600 }}>{post.type}</span>
                </div>
              </div>
            </div>

            {/* Share */}
            <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-lg)', padding: '20px', color: '#fff' }}>
              <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>Send the wham</p>
              <p style={{ margin: '0 0 14px', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Share to any platform</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
                {['WhatsApp','Telegram','Discord','Twitter','TikTok'].map(p => (
                  <button key={p} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 'var(--radius-sm)', padding: '8px 4px', color: '#fff', fontSize: 10, cursor: 'pointer', textAlign: 'center', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                  >{p}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-0.02em', margin: '0 0 20px' }}>More like this</h2>
            <div className="feed-grid">
              {related.map(p => <ContentCard key={p.id} post={p} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media(max-width:768px) {
          .post-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
