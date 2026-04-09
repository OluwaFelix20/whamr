'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, MessageCircle, Share2, Download, Zap, Lock } from 'lucide-react'
import { useState } from 'react'
import { Post, formatNumber, timeAgo } from '@/lib/data'

interface Props {
  post: Post
  showCreator?: boolean
}

export default function ContentCard({ post, showCreator = true }: Props) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(post.likes)

  function toggleLike(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setLiked(!liked)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  return (
    <Link href={`/c/${post.id}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div className="content-card">
        {/* Image */}
        <div style={{ position: 'relative', background: 'var(--clr-paper-2)' }}>
          <img
            src={post.imageUrl}
            alt={post.caption}
            style={{ width: '100%', display: 'block', objectFit: 'cover' }}
            loading="lazy"
          />

          {/* Viral badge */}
          {post.isViral && (
            <div style={{ position: 'absolute', top: 8, left: 8 }}>
              <span className="wham-badge"><Zap size={10} /> WHAM</span>
            </div>
          )}

          {/* Premium lock */}
          {post.isPremium && (
            <div style={{
              position: 'absolute', inset: 0,
              background: 'rgba(13,13,13,0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(6px)',
            }}>
              <div style={{ textAlign: 'center', color: '#fff' }}>
                <Lock size={24} />
                <p style={{ margin: '4px 0 0', fontSize: 12, fontWeight: 600 }}>Premium</p>
              </div>
            </div>
          )}

          {/* Type badge */}
          {post.type !== 'MEME' && (
            <div style={{
              position: 'absolute', top: 8, right: 8,
              background: 'rgba(13,13,13,0.6)', color: '#fff',
              fontSize: 10, fontWeight: 700, padding: '2px 7px',
              borderRadius: 'var(--radius-full)', letterSpacing: '0.05em',
            }}>
              {post.type}
            </div>
          )}
        </div>

        {/* Caption */}
        <div style={{ padding: '10px 12px 4px' }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, lineHeight: 1.4, color: 'var(--clr-ink)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
            {post.caption}
          </p>
        </div>

        {/* Tags */}
        <div style={{ padding: '4px 12px 8px', display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {post.tags.slice(0, 2).map(tag => (
            <span key={tag} className="tag-pill" style={{ fontSize: 11 }}>#{tag}</span>
          ))}
        </div>

        {/* Creator */}
        {showCreator && (
          <div style={{ padding: '6px 12px 8px', borderTop: '1px solid var(--clr-paper-2)', display: 'flex', alignItems: 'center', gap: 7 }}>
            <img
              src={post.creator.avatarUrl}
              alt={post.creator.displayName}
              style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--clr-paper-2)' }}
            />
            <span style={{ fontSize: 12, color: 'var(--clr-ink-80)', fontWeight: 500, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {post.creator.username}
            </span>
            <span style={{ fontSize: 11, color: 'var(--clr-ink-40)' }}>{timeAgo(post.createdAt)}</span>
          </div>
        )}

        {/* Engagement */}
        <div style={{
          padding: '8px 12px',
          borderTop: '1px solid var(--clr-paper-2)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <button
            onClick={toggleLike}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: 12, color: liked ? 'var(--clr-wham)' : 'var(--clr-ink-40)',
              fontWeight: 500, transition: 'color 0.15s',
            }}
          >
            <Heart size={14} fill={liked ? 'var(--clr-wham)' : 'none'} />
            {formatNumber(likeCount)}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--clr-ink-40)' }}>
            <MessageCircle size={14} />
            {formatNumber(post.comments)}
          </div>

          <div style={{ flex: 1 }} />

          <button
            onClick={e => { e.preventDefault(); e.stopPropagation() }}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: 12, color: 'var(--clr-ink-40)', transition: 'color 0.15s',
            }}
          >
            <Share2 size={13} />
          </button>

          <button
            onClick={e => { e.preventDefault(); e.stopPropagation() }}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: 12, color: 'var(--clr-ink-40)', transition: 'color 0.15s',
            }}
          >
            <Download size={13} />
          </button>
        </div>
      </div>
    </Link>
  )
}
