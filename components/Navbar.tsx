'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Search, Bell, Plus, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(250,250,248,0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--clr-paper-3)',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 20px', height: 60, display: 'flex', alignItems: 'center', gap: 16 }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22,
            letterSpacing: '-0.02em', color: 'var(--clr-ink)',
          }}>
            Wh<span style={{ color: 'var(--clr-wham)' }}>a</span>mr
          </span>
        </Link>

        {/* Search - desktop */}
        <div style={{ flex: 1, maxWidth: 480, position: 'relative', display: 'flex', alignItems: 'center' }} className="hidden-mobile">
          <Search size={16} style={{ position: 'absolute', left: 12, color: 'var(--clr-ink-40)', pointerEvents: 'none' }} />
          <input
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Search memes, stickers, creators…"
            className="input-base"
            style={{ paddingLeft: 38, height: 38, fontSize: 14 }}
          />
        </div>

        {/* Nav links - desktop */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden-mobile">
          {[
            { href: '/explore', label: 'Explore' },
            { href: '/dojos', label: 'Dojos' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14,
              color: 'var(--clr-ink-80)', textDecoration: 'none',
              padding: '6px 14px', borderRadius: 'var(--radius-full)',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-ink-10)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ flex: 1 }} />

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link href="/create" className="btn-wham" style={{ padding: '8px 16px', fontSize: 13 }}>
            <Plus size={14} />
            Create
          </Link>

          <Link href="/notifications" style={{
            width: 36, height: 36, borderRadius: 'var(--radius-full)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--clr-ink)', textDecoration: 'none',
            background: 'var(--clr-ink-10)',
            transition: 'background 0.15s',
          }}>
            <Bell size={16} />
          </Link>

          <Link href="/login" className="btn-outline" style={{ padding: '7px 16px', fontSize: 13, display: 'flex' }}>
            Sign in
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ borderTop: '1px solid var(--clr-paper-3)', padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ position: 'relative', marginBottom: 4 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--clr-ink-40)' }} />
            <input placeholder="Search…" className="input-base" style={{ paddingLeft: 38, height: 38, fontSize: 14 }} />
          </div>
          {[
            { href: '/explore', label: 'Explore' },
            { href: '/dojos', label: 'Dojos' },
            { href: '/create', label: 'Create' },
            { href: '/login', label: 'Sign in' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)} style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15,
              color: 'var(--clr-ink)', textDecoration: 'none',
              padding: '10px 14px', borderRadius: 'var(--radius-md)',
              background: 'var(--clr-ink-10)',
            }}>
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px) {
          .hidden-mobile { display:none !important; }
          .show-mobile { display:flex !important; }
        }
      `}</style>
    </header>
  )
}
