'use client'
import { useState } from 'react'
import { Heart, MessageCircle, UserPlus, Share2, Bell, Settings, Zap, AtSign } from 'lucide-react'
import { MOCK_CREATORS } from '@/lib/data'
import Link from 'next/link'

interface Notification {
  id: string
  type: 'LIKE' | 'COMMENT' | 'FOLLOW' | 'SHARE' | 'MENTION' | 'SYSTEM'
  actor: typeof MOCK_CREATORS[0]
  content: string
  time: string
  read: boolean
  postThumb?: string
}

const NOTIFS: Notification[] = [
  { id: 'n1', type: 'LIKE', actor: MOCK_CREATORS[0], content: 'liked your meme', time: '2m', read: false, postThumb: 'https://picsum.photos/seed/n1/60/60' },
  { id: 'n2', type: 'COMMENT', actor: MOCK_CREATORS[1], content: 'commented: "this is the one 😭"', time: '15m', read: false, postThumb: 'https://picsum.photos/seed/n2/60/60' },
  { id: 'n3', type: 'FOLLOW', actor: MOCK_CREATORS[2], content: 'started following you', time: '1h', read: false },
  { id: 'n4', type: 'SHARE', actor: MOCK_CREATORS[3], content: 'shared your meme to 3 platforms', time: '2h', read: true, postThumb: 'https://picsum.photos/seed/n4/60/60' },
  { id: 'n5', type: 'MENTION', actor: MOCK_CREATORS[0], content: 'mentioned you in a comment', time: '3h', read: true },
  { id: 'n6', type: 'LIKE', actor: MOCK_CREATORS[1], content: 'liked your sticker pack', time: '5h', read: true },
  { id: 'n7', type: 'SYSTEM', actor: MOCK_CREATORS[0], content: 'Your post hit 10,000 views — it\'s going viral!', time: '6h', read: true },
  { id: 'n8', type: 'FOLLOW', actor: MOCK_CREATORS[2], content: 'started following you', time: '8h', read: true },
]

const ICON_MAP = {
  LIKE: { icon: <Heart size={14} />, color: 'var(--clr-wham)' },
  COMMENT: { icon: <MessageCircle size={14} />, color: '#3B82F6' },
  FOLLOW: { icon: <UserPlus size={14} />, color: 'var(--clr-mint)' },
  SHARE: { icon: <Share2 size={14} />, color: 'var(--clr-violet)' },
  MENTION: { icon: <AtSign size={14} />, color: 'var(--clr-gold)' },
  SYSTEM: { icon: <Zap size={14} />, color: 'var(--clr-wham)' },
}

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(NOTIFS)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const unreadCount = notifs.filter(n => !n.read).length

  function markAllRead() {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  }

  const displayed = filter === 'unread' ? notifs.filter(n => !n.read) : notifs

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em', margin: '0 0 2px' }}>Notifications</h1>
          {unreadCount > 0 && <p style={{ margin: 0, fontSize: 13, color: 'var(--clr-wham)', fontWeight: 600 }}>{unreadCount} unread</p>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {unreadCount > 0 && (
            <button onClick={markAllRead} style={{ padding: '8px 14px', background: 'var(--clr-paper-2)', border: 'none', borderRadius: 'var(--radius-full)', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--clr-ink-80)' }}>
              Mark all read
            </button>
          )}
          <Link href="/settings/notifications" style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--clr-paper-2)', borderRadius: 'var(--radius-full)', color: 'var(--clr-ink)', textDecoration: 'none' }}>
            <Settings size={16} />
          </Link>
        </div>
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 4, background: 'var(--clr-paper-2)', padding: 4, borderRadius: 'var(--radius-full)', width: 'fit-content', marginBottom: 20 }}>
        {(['all', 'unread'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 20px', borderRadius: 'var(--radius-full)', border: 'none', background: filter === f ? 'var(--clr-ink)' : 'transparent', color: filter === f ? '#fff' : 'var(--clr-ink-80)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize' }}>
            {f}{f === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {displayed.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--clr-ink-40)' }}>
            <Bell size={40} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
            <p style={{ margin: 0 }}>No notifications here</p>
          </div>
        )}
        {displayed.map(notif => {
          const { icon, color } = ICON_MAP[notif.type]
          return (
            <div key={notif.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 14px', background: notif.read ? 'transparent' : 'rgba(255,60,47,0.05)', borderRadius: 'var(--radius-md)', transition: 'background 0.15s', cursor: 'pointer', position: 'relative' }}
              onMouseEnter={e => { if (notif.read) (e.currentTarget as HTMLElement).style.background = 'var(--clr-paper-2)' }}
              onMouseLeave={e => { if (notif.read) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              {/* Unread dot */}
              {!notif.read && <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 3, height: 28, background: 'var(--clr-wham)', borderRadius: '0 2px 2px 0' }} />}

              {/* Avatar + type icon */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                {notif.type !== 'SYSTEM' ? (
                  <img src={notif.actor.avatarUrl} alt="" style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--clr-paper-2)' }} />
                ) : (
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--clr-wham)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={20} style={{ color: '#fff' }} />
                  </div>
                )}
                <div style={{ position: 'absolute', bottom: -2, right: -2, width: 20, height: 20, background: color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--clr-paper)', color: '#fff' }}>
                  {icon}
                </div>
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4 }}>
                  {notif.type !== 'SYSTEM' && (
                    <span style={{ fontWeight: 700 }}>{notif.actor.displayName} </span>
                  )}
                  <span style={{ color: 'var(--clr-ink-80)' }}>{notif.content}</span>
                </p>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--clr-ink-40)' }}>{notif.time} ago</p>
              </div>

              {/* Post thumb */}
              {notif.postThumb && (
                <img src={notif.postThumb} alt="" style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
