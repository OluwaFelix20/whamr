'use client'
import { useState } from 'react'
import Link from 'next/link'
import { TrendingUp, Eye, Heart, Share2, Download, DollarSign, Users, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { MOCK_POSTS, MOCK_CREATORS, formatNumber } from '@/lib/data'

const PERIODS = ['7d', '30d', '90d'] as const
type Period = typeof PERIODS[number]

function StatCard({ label, value, change, icon, color }: { label: string; value: string; change: number; icon: React.ReactNode; color: string }) {
  const positive = change >= 0
  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: `${color}18`, color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <span style={{ fontSize: 12, fontWeight: 600, color: positive ? '#16a34a' : '#dc2626', display: 'flex', alignItems: 'center', gap: 2 }}>
          {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(change)}%
        </span>
      </div>
      <p style={{ margin: '0 0 2px', fontSize: 26, fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.02em' }}>{value}</p>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>{label}</p>
    </div>
  )
}

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>('30d')
  const creator = MOCK_CREATORS[0]
  const topPosts = [...MOCK_POSTS].sort((a, b) => b.viralityScore - a.viralityScore).slice(0, 5)

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src={creator.avatarUrl} alt="" style={{ width: 52, height: 52, borderRadius: '50%', outline: '2.5px solid var(--clr-wham)', outlineOffset: 2 }} />
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-0.02em', margin: '0 0 2px' }}>Creator Dashboard</h1>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>@{creator.username}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--clr-paper-2)', padding: 4, borderRadius: 'var(--radius-full)' }}>
          {PERIODS.map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: '7px 16px', borderRadius: 'var(--radius-full)', border: 'none', background: period === p ? 'var(--clr-ink)' : 'transparent', color: period === p ? '#fff' : 'var(--clr-ink-80)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Earnings banner */}
      <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-xl)', padding: '24px 28px', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <p style={{ margin: '0 0 4px', fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>This month's earnings</p>
          <p style={{ margin: '0 0 8px', fontSize: 40, fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>$284.50</p>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Next payout on 1st · min $25</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link href="/dashboard/earnings" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--clr-wham)', color: '#fff', border: 'none', borderRadius: 'var(--radius-full)', padding: '10px 20px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, cursor: 'pointer', textDecoration: 'none' }}>
            <DollarSign size={15} /> Request payout
          </Link>
          <Link href="/dashboard/earnings" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: 'var(--radius-full)', padding: '10px 20px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, cursor: 'pointer', textDecoration: 'none' }}>
            View history
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard label="Total views" value="284K" change={+18} icon={<Eye size={18} />} color="var(--clr-violet)" />
        <StatCard label="Total likes" value="42.1K" change={+12} icon={<Heart size={18} />} color="var(--clr-wham)" />
        <StatCard label="Shares" value="8.3K" change={+31} icon={<Share2 size={18} />} color="var(--clr-mint)" />
        <StatCard label="Downloads" value="12.8K" change={-4} icon={<Download size={18} />} color="var(--clr-gold)" />
        <StatCard label="New followers" value="2,140" change={+22} icon={<Users size={18} />} color="var(--clr-ink)" />
        <StatCard label="Viral posts" value="3" change={+200} icon={<Zap size={18} />} color="var(--clr-wham)" />
      </div>

      {/* Top content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* Top posts */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, margin: 0 }}>Top performing content</p>
            <Link href="/dashboard/content" style={{ fontSize: 12, color: 'var(--clr-wham)', textDecoration: 'none', fontWeight: 600 }}>See all</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {topPosts.map((post, i) => (
              <Link key={post.id} href={`/c/${post.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', padding: '8px', borderRadius: 'var(--radius-md)', transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-paper-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--clr-ink-40)', width: 16, textAlign: 'center', flexShrink: 0 }}>{i + 1}</span>
                <img src={post.imageUrl} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 2px', fontSize: 13, fontWeight: 500, color: 'var(--clr-ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.caption}</p>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--clr-ink-40)' }}>♥ {formatNumber(post.likes)} · 👁 {formatNumber(post.views)}</p>
                </div>
                {post.isViral && <span className="wham-badge" style={{ flexShrink: 0 }}>🔥</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* Sharing breakdown */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, margin: '0 0 16px' }}>Shares by platform</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { name: 'WhatsApp', pct: 38, color: '#25D366' },
              { name: 'Telegram', pct: 22, color: '#2AABEE' },
              { name: 'Twitter/X', pct: 18, color: '#000' },
              { name: 'Discord', pct: 12, color: '#5865F2' },
              { name: 'Reddit', pct: 7, color: '#FF4500' },
              { name: 'Other', pct: 3, color: '#888' },
            ].map(p => (
              <div key={p.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{p.pct}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${p.pct}%`, background: p.color, borderRadius: 'var(--radius-full)', transition: 'width 0.6s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ paddingBottom: 60 }} />
    </div>
  )
}
