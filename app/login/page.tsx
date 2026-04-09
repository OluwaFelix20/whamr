'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Zap } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32 }}>
              Wh<span style={{ color: 'var(--clr-wham)' }}>a</span>mr
            </span>
          </Link>
          <p style={{ margin: '8px 0 0', fontSize: 15, color: 'var(--clr-ink-40)' }}>Welcome back. Drop the wham.</p>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '32px', boxShadow: 'var(--shadow-hover)' }}>
          {/* OAuth */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {[
              { name: 'Google', color: '#fff', textColor: 'var(--clr-ink)', border: 'var(--clr-paper-3)', icon: 'G' },
              { name: 'GitHub', color: '#24292e', textColor: '#fff', border: 'transparent', icon: '' },
            ].map(p => (
              <button key={p.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '11px', background: p.color, border: `1.5px solid ${p.border}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: p.textColor, transition: 'opacity 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                <span style={{ width: 20, height: 20, borderRadius: 4, background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>{p.icon}</span>
                Continue with {p.name}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--clr-paper-3)' }} />
            <span style={{ fontSize: 12, color: 'var(--clr-ink-40)', fontWeight: 600 }}>or email</span>
            <div style={{ flex: 1, height: 1, background: 'var(--clr-paper-3)' }} />
          </div>

          {/* Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="input-base" />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600 }}>Password</label>
                <Link href="/forgot-password" style={{ fontSize: 12, color: 'var(--clr-wham)', textDecoration: 'none', fontWeight: 600 }}>Forgot?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="input-base" style={{ paddingRight: 42 }} />
                <button onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-ink-40)', padding: 0, display: 'flex' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button className="btn-wham" style={{ width: '100%', justifyContent: 'center', marginTop: 4, fontSize: 15, padding: '13px' }}>
              Sign in
            </button>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--clr-ink-40)' }}>
          No account?{' '}
          <Link href="/signup" style={{ color: 'var(--clr-wham)', textDecoration: 'none', fontWeight: 700 }}>Create one free</Link>
        </p>
      </div>
    </div>
  )
}
