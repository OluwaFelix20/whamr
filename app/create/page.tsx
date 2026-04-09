'use client'
import { useState, useRef, useCallback } from 'react'
import { Upload, Sparkles, Type, Image, Sliders, Download, Send, X, RotateCcw, Plus } from 'lucide-react'
import Link from 'next/link'

const TEMPLATES = [
  { id: 't1', name: 'Drake', url: 'https://picsum.photos/seed/drake/400/400' },
  { id: 't2', name: 'Distracted', url: 'https://picsum.photos/seed/distracted/400/400' },
  { id: 't3', name: 'Two Buttons', url: 'https://picsum.photos/seed/buttons/400/400' },
  { id: 't4', name: 'Brain Expand', url: 'https://picsum.photos/seed/brain/400/400' },
  { id: 't5', name: 'This is Fine', url: 'https://picsum.photos/seed/fine/400/400' },
  { id: 't6', name: 'Woman Cat', url: 'https://picsum.photos/seed/womancat/400/400' },
]

const AI_CAPTIONS = [
  'When the deploy works on the first try',
  'Me pretending to know what I\'m doing',
  'Nobody: Absolutely nobody: This situation:',
]

type Tab = 'template' | 'upload' | 'text' | 'adjust'

export default function CreatePage() {
  const [activeTab, setActiveTab] = useState<Tab>('template')
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [fontSize, setFontSize] = useState(32)
  const [brightness, setBrightness] = useState(0)
  const [contrast, setContrast] = useState(0)
  const [showAICaptions, setShowAICaptions] = useState(false)
  const [caption, setCaption] = useState('')
  const [tags, setTags] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: 'template', icon: <Image size={16} />, label: 'Template' },
    { id: 'upload', icon: <Upload size={16} />, label: 'Upload' },
    { id: 'text', icon: <Type size={16} />, label: 'Text' },
    { id: 'adjust', icon: <Sliders size={16} />, label: 'Adjust' },
  ]

  const imageFilter = `brightness(${1 + brightness / 100}) contrast(${1 + contrast / 100})`

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, letterSpacing: '-0.02em', margin: '0 0 4px' }}>Create a wham</h1>
        <p style={{ color: 'var(--clr-ink-40)', margin: 0, fontSize: 14 }}>Build something worth sending</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,360px)', gap: 28, alignItems: 'start' }}>
        {/* Canvas area */}
        <div>
          {/* Preview */}
          <div style={{ background: 'var(--clr-ink)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 16, minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {selectedTemplate ? (
              <div style={{ width: '100%', position: 'relative' }}>
                <img src={selectedTemplate} alt="meme base" style={{ width: '100%', display: 'block', filter: imageFilter }} />
                {topText && (
                  <div style={{ position: 'absolute', top: 12, left: 0, right: 0, textAlign: 'center', fontFamily: 'Impact, serif', fontSize: fontSize, color: '#fff', textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000', padding: '0 16px', letterSpacing: '0.02em', lineHeight: 1.1, wordBreak: 'break-word' }}>
                    {topText.toUpperCase()}
                  </div>
                )}
                {bottomText && (
                  <div style={{ position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center', fontFamily: 'Impact, serif', fontSize: fontSize, color: '#fff', textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000', padding: '0 16px', letterSpacing: '0.02em', lineHeight: 1.1, wordBreak: 'break-word' }}>
                    {bottomText.toUpperCase()}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', padding: 40 }}>
                <Image size={48} style={{ margin: '0 auto 12px', display: 'block' }} />
                <p style={{ margin: 0, fontSize: 15 }}>Pick a template or upload an image</p>
              </div>
            )}
          </div>

          {/* Tool tabs */}
          <div style={{ display: 'flex', gap: 4, background: 'var(--clr-paper-2)', padding: 4, borderRadius: 'var(--radius-full)', marginBottom: 20, width: 'fit-content' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 'var(--radius-full)', border: 'none', background: activeTab === t.id ? 'var(--clr-ink)' : 'transparent', color: activeTab === t.id ? '#fff' : 'var(--clr-ink-80)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Template tab */}
          {activeTab === 'template' && (
            <div>
              <p style={{ fontSize: 13, color: 'var(--clr-ink-40)', marginBottom: 12 }}>Classic templates</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {TEMPLATES.map(t => (
                  <button key={t.id} onClick={() => setSelectedTemplate(t.url)} style={{ padding: 0, border: selectedTemplate === t.url ? '2.5px solid var(--clr-wham)' : '2.5px solid transparent', borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer', background: 'none', transition: 'border-color 0.15s' }}>
                    <img src={t.url} alt={t.name} style={{ width: '100%', display: 'block', aspectRatio: '1', objectFit: 'cover' }} />
                    <p style={{ margin: 0, fontSize: 11, padding: '4px', textAlign: 'center', background: 'var(--clr-paper-2)', color: 'var(--clr-ink-80)', fontWeight: 600 }}>{t.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Upload tab */}
          {activeTab === 'upload' && (
            <div
              onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={e => { e.preventDefault(); setIsDragging(false) }}
              onClick={() => fileRef.current?.click()}
              style={{ border: `2px dashed ${isDragging ? 'var(--clr-wham)' : 'var(--clr-paper-3)'}`, borderRadius: 'var(--radius-lg)', padding: '48px 24px', textAlign: 'center', cursor: 'pointer', background: isDragging ? 'rgba(255,60,47,0.04)' : 'transparent', transition: 'all 0.15s' }}
            >
              <Upload size={32} style={{ margin: '0 auto 12px', display: 'block', color: 'var(--clr-ink-40)' }} />
              <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: 15 }}>Drop an image here</p>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-ink-40)' }}>PNG, JPG, GIF, WebP · max 10MB</p>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} />
            </div>
          )}

          {/* Text tab */}
          {activeTab === 'text' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--clr-ink-80)', display: 'block', marginBottom: 6 }}>Top text</label>
                <input value={topText} onChange={e => setTopText(e.target.value)} placeholder="TOP TEXT" className="input-base" style={{ textTransform: 'uppercase' }} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--clr-ink-80)', display: 'block', marginBottom: 6 }}>Bottom text</label>
                <input value={bottomText} onChange={e => setBottomText(e.target.value)} placeholder="BOTTOM TEXT" className="input-base" style={{ textTransform: 'uppercase' }} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--clr-ink-80)', display: 'block', marginBottom: 6 }}>Font size — {fontSize}px</label>
                <input type="range" min={16} max={72} value={fontSize} onChange={e => setFontSize(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--clr-wham)' }} />
              </div>

              {/* AI captions */}
              <button onClick={() => setShowAICaptions(!showAICaptions)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', background: 'var(--clr-violet)', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13 }}>
                <Sparkles size={14} /> AI caption suggestions
              </button>
              {showAICaptions && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {AI_CAPTIONS.map(c => (
                    <button key={c} onClick={() => { setCaption(c); setShowAICaptions(false) }} style={{ textAlign: 'left', padding: '10px 14px', background: 'var(--clr-paper-2)', border: '1px solid var(--clr-paper-3)', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: 13, transition: 'background 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-paper-3)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'var(--clr-paper-2)')}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Adjust tab */}
          {activeTab === 'adjust' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <label style={{ fontSize: 13, fontWeight: 600 }}>Brightness</label>
                  <span style={{ fontSize: 13, color: 'var(--clr-ink-40)' }}>{brightness > 0 ? '+' : ''}{brightness}%</span>
                </div>
                <input type="range" min={-50} max={50} value={brightness} onChange={e => setBrightness(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--clr-wham)' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <label style={{ fontSize: 13, fontWeight: 600 }}>Contrast</label>
                  <span style={{ fontSize: 13, color: 'var(--clr-ink-40)' }}>{contrast > 0 ? '+' : ''}{contrast}%</span>
                </div>
                <input type="range" min={-50} max={50} value={contrast} onChange={e => setContrast(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--clr-wham)' }} />
              </div>
              <button onClick={() => { setBrightness(0); setContrast(0) }} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', background: 'var(--clr-paper-2)', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: 13, fontWeight: 600, width: 'fit-content' }}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          )}
        </div>

        {/* Publish panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 80 }}>
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, margin: '0 0 16px' }}>Publish</p>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Caption</label>
              <textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder="Describe your wham…" className="input-base" rows={3} style={{ resize: 'vertical' }} />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Tags</label>
              <input value={tags} onChange={e => setTags(e.target.value)} placeholder="#relatable #work #friday" className="input-base" />
              <p style={{ margin: '4px 0 0', fontSize: 11, color: 'var(--clr-ink-40)' }}>Add up to 30 tags for better discovery</p>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8 }}>Content type</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
                {['Meme', 'Sticker', 'GIF', 'Image'].map(type => (
                  <button key={type} style={{ padding: '8px', background: type === 'Meme' ? 'var(--clr-ink)' : 'var(--clr-paper-2)', color: type === 'Meme' ? '#fff' : 'var(--clr-ink)', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button className="btn-wham" style={{ width: '100%', justifyContent: 'center', fontSize: 15 }}>
              <Send size={15} /> Publish wham
            </button>
          </div>

          <div style={{ background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-lg)', padding: '16px 20px' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, margin: '0 0 10px' }}>Export instead?</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['Download PNG', 'Download GIF', 'Add to WhatsApp'].map(opt => (
                <button key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#fff', border: '1px solid var(--clr-paper-3)', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: 13, fontWeight: 600, transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--clr-paper-2)')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
                >
                  <Download size={13} /> {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px) {
          .create-grid { grid-template-columns:1fr !important; }
        }
      `}</style>
    </div>
  )
}
