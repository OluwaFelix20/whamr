'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search, Users, Zap, ArrowRight } from 'lucide-react'
import { MOCK_DOJOS, formatNumber } from '@/lib/data'

const DOJO_CATS = ['All', 'Memes', 'Anime', 'Gaming', 'Sports', 'Pop Culture', 'Stickers', 'Regional']

export default function DojosPage() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = MOCK_DOJOS.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.description.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || d.category === cat
    return matchSearch && matchCat
  })

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--clr-violet)', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 12px', borderRadius: 'var(--radius-full)', marginBottom: 16 }}>
          <Zap size={11} /> Communities
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(32px,5vw,52px)', letterSpacing: '-0.02em', margin: '0 0 14px' }}>
          Find your Dojo
        </h1>
        <p style={{ fontSize: 17, color: 'var(--clr-ink-80)', maxWidth: 440, margin: '0 auto 28px' }}>
          Communities built around what makes you wham. Join, post, and find your people.
        </p>

        {/* Search */}
        <div style={{ maxWidth: 440, margin: '0 auto', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--clr-ink-40)', pointerEvents: 'none' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dojos…" className="input-base" style={{ paddingLeft: 42, height: 44 }} />
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 36 }}>
        {DOJO_CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding: '7px 18px', borderRadius: 'var(--radius-full)', border: '1.5px solid', borderColor: cat === c ? 'var(--clr-violet)' : 'var(--clr-paper-3)', background: cat === c ? 'var(--clr-violet)' : '#fff', color: cat === c ? '#fff' : 'var(--clr-ink)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.15s' }}>
            {c}
          </button>
        ))}
      </div>

      {/* Dojos grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {filtered.map(dojo => (
          <Link key={dojo.id} href={`/dojos/${dojo.id}`} style={{ textDecoration: 'none' }}>
            <div className="content-card" style={{ borderRadius: 'var(--radius-lg)' }}>
              {/* Cover */}
              <div style={{ height: 110, position: 'relative', overflow: 'hidden', background: 'var(--clr-ink)' }}>
                <img src={dojo.coverUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '3px 9px', borderRadius: 'var(--radius-full)', backdropFilter: 'blur(6px)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {dojo.category}
                  </span>
                </div>
              </div>

              <div style={{ padding: '14px 16px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <img src={dojo.avatarUrl} alt={dojo.name} style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', flexShrink: 0, border: '2px solid var(--clr-paper)', marginTop: -28, position: 'relative' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: '0 0 4px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>{dojo.name}</p>
                  <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--clr-ink-80)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{dojo.description}</p>
                  <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--clr-ink-40)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={12} /> {formatNumber(dojo.members)}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Zap size={12} /> {formatNumber(dojo.posts)} posts</span>
                  </div>
                </div>
              </div>

              <div style={{ padding: '0 16px 16px' }}>
                <button className="btn-wham" style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: '9px' }}>
                  Join Dojo <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--clr-ink-40)' }}>
          <p style={{ fontSize: 16, margin: 0 }}>No dojos found. Try a different search.</p>
        </div>
      )}

      {/* Create dojo CTA */}
      <div style={{ marginTop: 48, background: 'var(--clr-ink)', borderRadius: 'var(--radius-xl)', padding: '36px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: '#fff', margin: '0 0 10px' }}>Start your own Dojo</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', margin: '0 0 20px', fontSize: 15 }}>Build a community around your niche. Free for everyone.</p>
        <Link href="/signup" className="btn-wham">Create a Dojo <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}
