'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Check, ArrowRight, Zap } from 'lucide-react'

const INTERESTS = [
  { id: 'memes', label: 'Memes', emoji: '😂' },
  { id: 'anime', label: 'Anime', emoji: '⚡' },
  { id: 'gaming', label: 'Gaming', emoji: '🎮' },
  { id: 'sports', label: 'Sports', emoji: '🏆' },
  { id: 'pop', label: 'Pop Culture', emoji: '🎬' },
  { id: 'animals', label: 'Animals', emoji: '🐾' },
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'food', label: 'Food', emoji: '🍕' },
  { id: 'travel', label: 'Travel', emoji: '✈️' },
  { id: 'reaction', label: 'Reactions', emoji: '😭' },
  { id: 'wholesome', label: 'Wholesome', emoji: '🌟' },
  { id: 'chaos', label: 'Chaos', emoji: '🌀' },
]

type Step = 1 | 2 | 3

export default function SignupPage() {
  const [step, setStep] = useState<Step>(1)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [selected, setSelected] = useState<string[]>([])

  function toggleInterest(id: string) {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const STEPS = [
    { n: 1, label: 'Account' },
    { n: 2, label: 'Interests' },
    { n: 3, label: 'Ready' },
  ]

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28 }}>
              Wh<span style={{ color: 'var(--clr-wham)' }}>a</span>mr
            </span>
          </Link>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, alignItems: 'center', justifyContent: 'center' }}>
          {STEPS.map((s, i) => (
            <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: step >= s.n ? 'var(--clr-wham)' : 'var(--clr-paper-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}>
                  {step > s.n ? <Check size={13} style={{ color: '#fff' }} /> : <span style={{ fontSize: 12, fontWeight: 700, color: step >= s.n ? '#fff' : 'var(--clr-ink-40)' }}>{s.n}</span>}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: step >= s.n ? 'var(--clr-ink)' : 'var(--clr-ink-40)' }}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && <div style={{ width: 32, height: 1, background: step > s.n ? 'var(--clr-wham)' : 'var(--clr-paper-3)', transition: 'background 0.3s' }} />}
            </div>
          ))}
        </div>

        {/* Step 1: Account */}
        {step === 1 && (
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '32px', boxShadow: 'var(--shadow-hover)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, margin: '0 0 4px' }}>Create your account</h2>
            <p style={{ color: 'var(--clr-ink-40)', fontSize: 14, margin: '0 0 24px' }}>Free forever. No credit card.</p>

            {/* OAuth */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
              {['Google', 'GitHub'].map(p => (
                <button key={p} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '11px', background: p === 'GitHub' ? '#24292e' : '#fff', border: '1.5px solid var(--clr-paper-3)', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: p === 'GitHub' ? '#fff' : 'var(--clr-ink)' }}>
                  Continue with {p}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ flex: 1, height: 1, background: 'var(--clr-paper-3)' }} />
              <span style={{ fontSize: 12, color: 'var(--clr-ink-40)', fontWeight: 600 }}>or email</span>
              <div style={{ flex: 1, height: 1, background: 'var(--clr-paper-3)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Username</label>
                <input value={username} onChange={e => setUsername(e.target.value)} placeholder="yourusername" className="input-base" />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="input-base" />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="min 8 characters" className="input-base" style={{ paddingRight: 42 }} />
                  <button onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-ink-40)', padding: 0, display: 'flex' }}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button className="btn-wham" onClick={() => setStep(2)} style={{ width: '100%', justifyContent: 'center', marginTop: 4, fontSize: 15, padding: '13px' }}>
                Continue <ArrowRight size={15} />
              </button>
            </div>

            <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: 'var(--clr-ink-40)' }}>
              By signing up you agree to our <Link href="#" style={{ color: 'var(--clr-ink)', textDecoration: 'underline' }}>Terms</Link> and <Link href="#" style={{ color: 'var(--clr-ink)', textDecoration: 'underline' }}>Privacy Policy</Link>
            </p>
          </div>
        )}

        {/* Step 2: Interests */}
        {step === 2 && (
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '32px', boxShadow: 'var(--shadow-hover)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, margin: '0 0 4px' }}>What makes you wham?</h2>
            <p style={{ color: 'var(--clr-ink-40)', fontSize: 14, margin: '0 0 24px' }}>Pick at least 3 — your feed will be tuned to these.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
              {INTERESTS.map(interest => {
                const active = selected.includes(interest.id)
                return (
                  <button key={interest.id} onClick={() => toggleInterest(interest.id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 8px', border: `2px solid ${active ? 'var(--clr-wham)' : 'var(--clr-paper-3)'}`, background: active ? 'rgba(255,60,47,0.06)' : '#fff', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: 'all 0.15s', position: 'relative' }}>
                    {active && <div style={{ position: 'absolute', top: 6, right: 6, width: 16, height: 16, background: 'var(--clr-wham)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={10} style={{ color: '#fff' }} /></div>}
                    <span style={{ fontSize: 24 }}>{interest.emoji}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: active ? 'var(--clr-wham)' : 'var(--clr-ink)' }}>{interest.label}</span>
                  </button>
                )
              })}
            </div>

            <button className="btn-wham" onClick={() => setStep(3)} disabled={selected.length < 3} style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px', opacity: selected.length < 3 ? 0.5 : 1 }}>
              Continue ({selected.length}/3 min) <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* Step 3: Done */}
        {step === 3 && (
          <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '40px 32px', boxShadow: 'var(--shadow-hover)', textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, background: 'var(--clr-wham)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Zap size={32} style={{ color: '#fff' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, margin: '0 0 8px' }}>You&apos;re in. 🎉</h2>
            <p style={{ color: 'var(--clr-ink-80)', fontSize: 15, margin: '0 0 28px', lineHeight: 1.6 }}>
              Your feed is ready. Start exploring or drop your first wham.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link href="/explore" className="btn-wham" style={{ justifyContent: 'center', fontSize: 15, padding: '13px' }}>
                Explore the feed <ArrowRight size={15} />
              </Link>
              <Link href="/create" className="btn-outline" style={{ justifyContent: 'center', fontSize: 15, padding: '12px' }}>
                Create your first wham
              </Link>
            </div>
          </div>
        )}

        {step === 1 && (
          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--clr-ink-40)' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: 'var(--clr-wham)', textDecoration: 'none', fontWeight: 700 }}>Sign in</Link>
          </p>
        )}
      </div>
    </div>
  )
}
