'use client'
import { useState } from 'react'
import { Filter, TrendingUp, Clock, Grid3X3 } from 'lucide-react'
import ContentCard from '@/components/ContentCard'
import { MOCK_POSTS, CATEGORIES } from '@/lib/data'

const TABS = [
  { id: 'trending', label: 'Trending', icon: <TrendingUp size={14}/> },
  { id: 'new', label: 'New', icon: <Clock size={14}/> },
  { id: 'categories', label: 'Categories', icon: <Grid3X3 size={14}/> },
]

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState('trending')
  const [activeCategory, setActiveCategory] = useState<string|null>(null)

  const posts = activeCategory
    ? MOCK_POSTS.filter(p => p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase())))
    : activeTab === 'new'
      ? [...MOCK_POSTS].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      : [...MOCK_POSTS].sort((a, b) => b.viralityScore - a.viralityScore)

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 20px' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(28px,4vw,40px)', letterSpacing: '-0.02em', margin: '0 0 4px' }}>
          Explore
        </h1>
        <p style={{ color: 'var(--clr-ink-40)', margin: 0, fontSize: 15 }}>Discover the best memes, stickers, and clips</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'var(--clr-paper-2)', padding: 4, borderRadius: 'var(--radius-full)', width: 'fit-content' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setActiveCategory(null) }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 18px', borderRadius: 'var(--radius-full)', border: 'none',
              background: activeTab === tab.id && !activeCategory ? 'var(--clr-ink)' : 'transparent',
              color: activeTab === tab.id && !activeCategory ? '#fff' : 'var(--clr-ink-80)',
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14,
              cursor: 'pointer', transition: 'background 0.2s, color 0.2s',
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Category chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 'var(--radius-full)',
              border: '1.5px solid',
              borderColor: activeCategory === cat.name ? 'var(--clr-wham)' : 'var(--clr-paper-3)',
              background: activeCategory === cat.name ? 'var(--clr-wham)' : '#fff',
              color: activeCategory === cat.name ? '#fff' : 'var(--clr-ink)',
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13,
              cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: 14 }}>{cat.emoji}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>
          Showing {posts.length} whamrs
          {activeCategory && ` in ${activeCategory}`}
        </p>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 'var(--radius-full)', border: '1px solid var(--clr-paper-3)', background: '#fff', cursor: 'pointer', fontSize: 13, color: 'var(--clr-ink-80)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
          <Filter size={13} /> Filter
        </button>
      </div>

      {/* Feed */}
      <div className="feed-grid stagger-children">
        {posts.map(post => (
          <ContentCard key={post.id} post={post} />
        ))}
      </div>

      {/* Load more */}
      <div style={{ textAlign: 'center', paddingTop: 40, paddingBottom: 20 }}>
        <button className="btn-outline" style={{ fontSize: 14 }}>Load more whamrs</button>
      </div>
    </div>
  )
}
