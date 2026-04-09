import Link from 'next/link'
import { ArrowRight, Zap, Globe, Users, TrendingUp, Shield, Sparkles } from 'lucide-react'
import { MOCK_POSTS, MOCK_CREATORS, formatNumber } from '@/lib/data'

const PLATFORMS = ['WhatsApp','Telegram','Discord','Instagram','TikTok','Twitter/X','Reddit','Signal','iMessage','Facebook']

export default function HomePage() {
  const featured = MOCK_POSTS.slice(0, 8)
  const topCreators = MOCK_CREATORS.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight:'92vh',display:'flex',flexDirection:'column',
        alignItems:'center',justifyContent:'center',
        padding:'60px 20px 40px',textAlign:'center',
        position:'relative',overflow:'hidden'
      }}>
        <div style={{position:'absolute',top:'10%',left:'-5%',width:500,height:500,background:'radial-gradient(circle,rgba(255,60,47,0.12) 0%,transparent 70%)',borderRadius:'50%',pointerEvents:'none'}}/>
        <div style={{position:'absolute',bottom:'5%',right:'-5%',width:600,height:600,background:'radial-gradient(circle,rgba(108,63,238,0.08) 0%,transparent 70%)',borderRadius:'50%',pointerEvents:'none'}}/>
        <div style={{marginBottom:24}}>
          <span style={{display:'inline-flex',alignItems:'center',gap:6,background:'var(--clr-wham)',color:'#fff',fontFamily:'var(--font-display)',fontWeight:700,fontSize:12,letterSpacing:'0.1em',textTransform:'uppercase',padding:'5px 14px',borderRadius:'var(--radius-full)'}}>
            <Zap size={12}/> The wham is live
          </span>
        </div>
        <h1 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:'clamp(52px,10vw,104px)',lineHeight:0.95,letterSpacing:'-0.03em',margin:'0 0 24px',maxWidth:900}}>
          Send the<br/><span className="gradient-text">wham.</span>
        </h1>
        <p style={{fontSize:'clamp(17px,2.5vw,21px)',color:'var(--clr-ink-80)',maxWidth:540,margin:'0 auto 40px',lineHeight:1.6}}>
          Find the right meme, sticker, or clip for any moment — and share it everywhere in one tap.
        </p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center',marginBottom:56}}>
          <Link href="/explore" className="btn-wham" style={{fontSize:16,padding:'14px 32px'}}>Start exploring <ArrowRight size={16}/></Link>
          <Link href="/signup" className="btn-outline" style={{fontSize:16,padding:'13px 32px'}}>Create for free</Link>
        </div>
        <div style={{maxWidth:600}}>
          <p style={{fontSize:12,color:'var(--clr-ink-40)',fontWeight:600,letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:14}}>Share to any platform instantly</p>
          <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:8}}>
            {PLATFORMS.map(p=>(<span key={p} className="tag-pill" style={{fontSize:12,padding:'5px 12px'}}>{p}</span>))}
          </div>
        </div>
      </section>

      {/* Feed Preview */}
      <section style={{padding:'60px 20px',background:'var(--clr-paper-2)'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:32,gap:16,flexWrap:'wrap'}}>
            <div>
              <p style={{margin:'0 0 6px',fontSize:12,fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--clr-wham)'}}>Trending now</p>
              <h2 style={{margin:0,fontFamily:'var(--font-display)',fontWeight:800,fontSize:'clamp(28px,4vw,42px)',letterSpacing:'-0.02em'}}>Today&apos;s whamrs</h2>
            </div>
            <Link href="/explore" className="btn-outline" style={{fontSize:14,padding:'9px 20px'}}>See all <ArrowRight size={14}/></Link>
          </div>
          <div className="feed-grid">
            {featured.map(post=>(
              <Link key={post.id} href={`/c/${post.id}`} style={{display:'block',textDecoration:'none',breakInside:'avoid',marginBottom:16}}>
                <div className="content-card">
                  <div style={{position:'relative'}}>
                    <img src={post.imageUrl} alt={post.caption} style={{width:'100%',display:'block'}} loading="lazy"/>
                    {post.isViral&&(<div style={{position:'absolute',top:8,left:8}}><span className="wham-badge"><Zap size={10}/>WHAM</span></div>)}
                  </div>
                  <div style={{padding:'10px 12px 12px'}}>
                    <p style={{margin:'0 0 8px',fontSize:13,fontWeight:500,lineHeight:1.4}}>{post.caption}</p>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <img src={post.creator.avatarUrl} alt="" style={{width:20,height:20,borderRadius:'50%'}}/>
                      <span style={{fontSize:12,color:'var(--clr-ink-40)'}}>{post.creator.username}</span>
                      <span style={{fontSize:12,color:'var(--clr-wham)',marginLeft:'auto',fontWeight:600}}>♥ {formatNumber(post.likes)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{padding:'80px 20px'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:56}}>
            <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:'clamp(32px,5vw,52px)',letterSpacing:'-0.02em',margin:'0 0 16px'}}>Everything you need to drop the wham</h2>
            <p style={{fontSize:18,color:'var(--clr-ink-80)',maxWidth:480,margin:'0 auto'}}>Create, discover, remix, and share — without ever leaving.</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:20}}>
            {[
              {icon:<Zap size={24}/>,color:'var(--clr-wham)',title:'Viral discovery',desc:'AI-powered feed surfaces the right content before it blows up. Never miss a wham.'},
              {icon:<Sparkles size={24}/>,color:'var(--clr-violet)',title:'Built-in editor',desc:'Multi-layer meme editor with AI captions, templates, filters, and GIF export — no app needed.'},
              {icon:<Globe size={24}/>,color:'var(--clr-mint)',title:'Share anywhere',desc:'One tap to WhatsApp, Telegram, TikTok, Discord, Instagram, and 7 more platforms.'},
              {icon:<Users size={24}/>,color:'var(--clr-gold)',title:'Dojos',desc:'Join communities built around your taste — Anime, Gaming, Sports, and everything in between.'},
              {icon:<TrendingUp size={24}/>,color:'var(--clr-wham)',title:'Creator economy',desc:'Earn from your content. Revenue share, premium posts, and brand partnerships.'},
              {icon:<Shield size={24}/>,color:'var(--clr-ink)',title:'Safe by default',desc:'AI moderation catches harmful content before it reaches the feed. Community reporting baked in.'},
            ].map(f=>(
              <div key={f.title} style={{background:'#fff',borderRadius:'var(--radius-lg)',padding:'28px 24px',boxShadow:'var(--shadow-card)'}}>
                <div style={{width:48,height:48,borderRadius:'var(--radius-md)',background:`${f.color}20`,color:f.color,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:16}}>{f.icon}</div>
                <h3 style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,margin:'0 0 8px',letterSpacing:'-0.01em'}}>{f.title}</h3>
                <p style={{margin:0,fontSize:14,color:'var(--clr-ink-80)',lineHeight:1.6}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Creators */}
      <section style={{padding:'60px 20px',background:'var(--clr-paper-2)'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{textAlign:'center',marginBottom:40}}>
            <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:'clamp(28px,4vw,42px)',letterSpacing:'-0.02em',margin:'0 0 10px'}}>Top creators this week</h2>
            <p style={{color:'var(--clr-ink-80)',margin:0,fontSize:16}}>The people behind the wham</p>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:16}}>
            {topCreators.map((creator,i)=>(
              <Link key={creator.id} href={`/u/${creator.username}`} style={{textDecoration:'none'}}>
                <div style={{background:'#fff',borderRadius:'var(--radius-lg)',padding:'24px 20px',textAlign:'center',boxShadow:'var(--shadow-card)',transition:'box-shadow 0.2s,transform 0.2s'}}>
                  {i===0&&(<div style={{marginBottom:8}}><span style={{fontSize:11,fontWeight:700,background:'var(--clr-gold)',padding:'2px 10px',borderRadius:'var(--radius-full)',color:'#7A5C00'}}>#1 This Week</span></div>)}
                  <img src={creator.avatarUrl} alt={creator.displayName} style={{width:64,height:64,borderRadius:'50%',margin:'0 auto 12px',display:'block',background:'var(--clr-paper-2)',outline:i===0?'3px solid var(--clr-wham)':'none',outlineOffset:2}}/>
                  <p style={{margin:'0 0 2px',fontFamily:'var(--font-display)',fontWeight:700,fontSize:15}}>{creator.displayName}</p>
                  <p style={{margin:'0 0 12px',fontSize:12,color:'var(--clr-ink-40)'}}>@{creator.username}</p>
                  <p style={{margin:'0 0 14px',fontSize:13,color:'var(--clr-ink-80)',lineHeight:1.5}}>{creator.bio}</p>
                  <div style={{display:'flex',justifyContent:'center',gap:16,fontSize:13}}>
                    <div style={{textAlign:'center'}}><div style={{fontWeight:700,fontFamily:'var(--font-display)'}}>{formatNumber(creator.followers)}</div><div style={{color:'var(--clr-ink-40)',fontSize:11}}>followers</div></div>
                    <div style={{textAlign:'center'}}><div style={{fontWeight:700,fontFamily:'var(--font-display)'}}>{formatNumber(creator.posts)}</div><div style={{color:'var(--clr-ink-40)',fontSize:11}}>posts</div></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{padding:'80px 20px',background:'var(--clr-ink)',textAlign:'center',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:'-20%',left:'50%',transform:'translateX(-50%)',width:800,height:400,background:'radial-gradient(circle,rgba(255,60,47,0.2) 0%,transparent 60%)',pointerEvents:'none'}}/>
        <div style={{position:'relative',maxWidth:600,margin:'0 auto'}}>
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:800,color:'#fff',fontSize:'clamp(36px,6vw,64px)',letterSpacing:'-0.02em',margin:'0 0 20px',lineHeight:1}}>
            Ready to drop<br/>your first wham?
          </h2>
          <p style={{color:'rgba(255,255,255,0.6)',fontSize:18,margin:'0 0 36px'}}>Free forever. No credit card. Just pure, uncut wham energy.</p>
          <Link href="/signup" className="btn-wham" style={{fontSize:17,padding:'15px 36px',display:'inline-flex'}}>Create your account <ArrowRight size={18}/></Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{padding:'32px 20px',borderTop:'1px solid var(--clr-paper-3)',background:'var(--clr-paper)'}}>
        <div style={{maxWidth:1200,margin:'0 auto',display:'flex',flexWrap:'wrap',gap:16,alignItems:'center',justifyContent:'space-between'}}>
          <span style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:18}}>Wh<span style={{color:'var(--clr-wham)'}}>a</span>mr</span>
          <div style={{display:'flex',gap:20,flexWrap:'wrap'}}>
            {['About','Creators','Blog','Privacy','Terms','Help'].map(l=>(<Link key={l} href="#" style={{fontSize:13,color:'var(--clr-ink-40)',textDecoration:'none'}}>{l}</Link>))}
          </div>
          <span style={{fontSize:12,color:'var(--clr-ink-40)'}}>© 2025 Whamr. Send the wham.</span>
        </div>
      </footer>
    </div>
  )
}
