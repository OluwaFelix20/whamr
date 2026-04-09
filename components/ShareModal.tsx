'use client'
import { X, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const PLATFORMS = [
  { name: 'WhatsApp', color: '#25D366', icon: '💬' },
  { name: 'Telegram', color: '#2AABEE', icon: '✈️' },
  { name: 'Twitter/X', color: '#000', icon: '✕' },
  { name: 'Instagram', color: '#E1306C', icon: '📸' },
  { name: 'TikTok', color: '#FF0050', icon: '🎵' },
  { name: 'Facebook', color: '#1877F2', icon: 'f' },
  { name: 'Discord', color: '#5865F2', icon: '🎮' },
  { name: 'Reddit', color: '#FF4500', icon: 'r' },
  { name: 'LinkedIn', color: '#0A66C2', icon: 'in' },
  { name: 'Email', color: '#555', icon: '✉️' },
]

interface Props {
  postId: string
  caption: string
  onClose: () => void
}

export default function ShareModal({ postId, caption, onClose }: Props) {
  const [copied, setCopied] = useState(false)
  const shareUrl = `https://whamr.com/c/${postId}`

  function copy() {
    navigator.clipboard.writeText(shareUrl).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(13,13,13,0.55)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 520,
          background: 'var(--clr-paper)',
          borderRadius: '24px 24px 0 0',
          padding: '20px 20px 32px',
          animation: 'slideUp 0.25s ease',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17 }}>Send the wham</p>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-ink-40)', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {/* Caption preview */}
        <div style={{ background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--clr-ink-80)' }}>
          {caption}
        </div>

        {/* Platforms grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 20 }}>
          {PLATFORMS.map(p => (
            <button
              key={p.name}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                background: 'none', border: 'none', cursor: 'pointer', padding: '8px 4px',
                borderRadius: 'var(--radius-md)', transition: 'background 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-ink-10)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'none')}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-md)',
                background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, color: '#fff', fontWeight: 700,
              }}>
                {p.icon}
              </div>
              <span style={{ fontSize: 10, color: 'var(--clr-ink-80)', textAlign: 'center', lineHeight: 1.2 }}>{p.name}</span>
            </button>
          ))}
        </div>

        {/* Copy link */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ flex: 1, background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-md)', padding: '10px 14px', fontSize: 13, color: 'var(--clr-ink-40)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {shareUrl}
          </div>
          <button onClick={copy} className="btn-wham" style={{ padding: '10px 16px', fontSize: 13 }}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  )
}
