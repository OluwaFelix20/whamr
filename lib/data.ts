export interface Post {
  id: string
  type: 'MEME' | 'IMAGE' | 'GIF' | 'STICKER' | 'VIDEO'
  imageUrl: string
  caption: string
  tags: string[]
  creator: Creator
  likes: number
  comments: number
  shares: number
  views: number
  viralityScore: number
  isViral: boolean
  createdAt: string
  isPremium?: boolean
  aspectRatio?: number
}

export interface Creator {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  isCreator: boolean
  isVerified: boolean
  followers: number
  following: number
  posts: number
  bio: string
  coverUrl?: string
}

export interface Pack {
  id: string
  name: string
  description: string
  coverUrl: string
  stickers: Post[]
  creator: Creator
  cloneCount: number
  isPublic: boolean
}

export interface Dojo {
  id: string
  name: string
  description: string
  avatarUrl: string
  coverUrl: string
  members: number
  posts: number
  category: string
  visibility: 'public' | 'private' | 'secret'
}

export const MOCK_CREATORS: Creator[] = [
  {
    id: 'c1', username: 'voidpixel', displayName: 'Void Pixel',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=voidpixel',
    isCreator: true, isVerified: true,
    followers: 142000, following: 312, posts: 847,
    bio: 'Making the internet weirder, one frame at a time.',
    coverUrl: 'https://picsum.photos/seed/cover1/1200/400',
  },
  {
    id: 'c2', username: 'memequeen', displayName: 'Meme Queen 👑',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=memequeen',
    isCreator: true, isVerified: true,
    followers: 89400, following: 204, posts: 1203,
    bio: 'Your daily dose of serotonin. Creator since 2019.',
    coverUrl: 'https://picsum.photos/seed/cover2/1200/400',
  },
  {
    id: 'c3', username: 'stickersmith', displayName: 'Sticker Smith',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=stickersmith',
    isCreator: true, isVerified: false,
    followers: 34200, following: 890, posts: 412,
    bio: 'Hand-crafted sticker packs for every mood.',
    coverUrl: 'https://picsum.photos/seed/cover3/1200/400',
  },
  {
    id: 'c4', username: 'reactgod', displayName: 'React God',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=reactgod',
    isCreator: false, isVerified: false,
    followers: 5600, following: 1200, posts: 88,
    bio: 'Just here for the chaos.',
    coverUrl: 'https://picsum.photos/seed/cover4/1200/400',
  },
]

const SEEDS = ['meme1','meme2','meme3','meme4','meme5','meme6','meme7','meme8','meme9','meme10','meme11','meme12','meme13','meme14','meme15','meme16','meme17','meme18','meme19','meme20']

export const MOCK_POSTS: Post[] = SEEDS.map((seed, i) => ({
  id: `p${i+1}`,
  type: i % 5 === 4 ? 'STICKER' : i % 7 === 0 ? 'GIF' : 'MEME',
  imageUrl: `https://picsum.photos/seed/${seed}/${400 + (i % 3) * 100}/${300 + (i % 4) * 80}`,
  caption: [
    'When the deploy finally works on a Friday',
    'Me pretending to understand the meeting',
    'Nobody: Absolutely nobody: My brain at 3am',
    'The audacity of this situation',
    'Sending this to the group chat rn',
    'This is fine everything is fine',
    'When you fix one bug and create 3 more',
    'The wham was heard across the office',
    'My sleep schedule said goodbye months ago',
    'POV: You forgot to save',
    'Mood: loading...',
    'Society if everyone just chilled',
    'Brain cells working overtime',
    'Current status: vibing dangerously',
    'The look you give when...',
    'Meanwhile in the group chat',
    'Certified whamr moment',
    'No thoughts, just chaos',
    'When the meme finds you first',
    'Absolute cinema right here',
  ][i],
  tags: [
    ['relatable','work','friday'],
    ['meetings','office'],
    ['brain','3am','insomnia'],
    ['audacity','reaction'],
    ['groupchat','share'],
    ['fine','chaos'],
    ['dev','coding','bugs'],
    ['wham','viral'],
    ['sleep','tired'],
    ['gaming','oops'],
    ['mood','vibes'],
    ['society','wholesome'],
    ['brain','overthinking'],
    ['vibes','current'],
    ['reaction','look'],
    ['groupchat','lol'],
    ['whamr','certified'],
    ['chaos','nothoughts'],
    ['meme','found'],
    ['cinema','reaction'],
  ][i],
  creator: MOCK_CREATORS[i % MOCK_CREATORS.length],
  likes: Math.floor(1200 + Math.random() * 48000),
  comments: Math.floor(40 + Math.random() * 2000),
  shares: Math.floor(200 + Math.random() * 8000),
  views: Math.floor(10000 + Math.random() * 300000),
  viralityScore: parseFloat((10 + Math.random() * 90).toFixed(1)),
  isViral: i < 5,
  createdAt: new Date(Date.now() - i * 3600000 * 6).toISOString(),
  isPremium: i === 2 || i === 8,
  aspectRatio: [1, 0.8, 1.25, 0.75, 1][i % 5],
}))

export const MOCK_PACKS: Pack[] = [
  {
    id: 'pk1',
    name: 'Chaos Pack',
    description: '30 stickers for every chaotic moment',
    coverUrl: 'https://picsum.photos/seed/pack1/400/400',
    stickers: MOCK_POSTS.slice(0, 6),
    creator: MOCK_CREATORS[0],
    cloneCount: 8420,
    isPublic: true,
  },
  {
    id: 'pk2',
    name: 'Reaction Essentials',
    description: 'The only pack you need in your life',
    coverUrl: 'https://picsum.photos/seed/pack2/400/400',
    stickers: MOCK_POSTS.slice(4, 10),
    creator: MOCK_CREATORS[1],
    cloneCount: 12300,
    isPublic: true,
  },
  {
    id: 'pk3',
    name: 'Certified Whamrs',
    description: 'Maximum impact, zero context needed',
    coverUrl: 'https://picsum.photos/seed/pack3/400/400',
    stickers: MOCK_POSTS.slice(8, 14),
    creator: MOCK_CREATORS[2],
    cloneCount: 5600,
    isPublic: true,
  },
]

export const MOCK_DOJOS: Dojo[] = [
  { id: 'd1', name: 'Big Brain Energy', description: 'Where galaxy-brained takes live', avatarUrl: 'https://picsum.photos/seed/dojo1/100/100', coverUrl: 'https://picsum.photos/seed/dojoc1/800/300', members: 48200, posts: 12400, category: 'Memes', visibility: 'public' },
  { id: 'd2', name: 'Anime Wham Zone', description: 'The finest anime reaction content on the internet', avatarUrl: 'https://picsum.photos/seed/dojo2/100/100', coverUrl: 'https://picsum.photos/seed/dojoc2/800/300', members: 93100, posts: 44200, category: 'Anime', visibility: 'public' },
  { id: 'd3', name: 'Gaming Chaos', description: 'Certified gaming moments, unhinged and proud', avatarUrl: 'https://picsum.photos/seed/dojo3/100/100', coverUrl: 'https://picsum.photos/seed/dojoc3/800/300', members: 71500, posts: 28900, category: 'Gaming', visibility: 'public' },
  { id: 'd4', name: 'Sticker Lab', description: 'Creators sharing and critiquing sticker packs', avatarUrl: 'https://picsum.photos/seed/dojo4/100/100', coverUrl: 'https://picsum.photos/seed/dojoc4/800/300', members: 12300, posts: 4100, category: 'Stickers', visibility: 'public' },
  { id: 'd5', name: 'Pop Culture Dump', description: 'Every reference you need, when you need it', avatarUrl: 'https://picsum.photos/seed/dojo5/100/100', coverUrl: 'https://picsum.photos/seed/dojoc5/800/300', members: 55000, posts: 19800, category: 'Pop Culture', visibility: 'public' },
  { id: 'd6', name: 'Sports Wham', description: 'Reactions faster than the actual highlights', avatarUrl: 'https://picsum.photos/seed/dojo6/100/100', coverUrl: 'https://picsum.photos/seed/dojoc6/800/300', members: 38700, posts: 16200, category: 'Sports', visibility: 'public' },
]

export const CATEGORIES = [
  { name: 'Trending', emoji: '🔥', count: 48200 },
  { name: 'Reactions', emoji: '😭', count: 31400 },
  { name: 'Gaming', emoji: '🎮', count: 22100 },
  { name: 'Anime', emoji: '⚡', count: 19800 },
  { name: 'Sports', emoji: '🏆', count: 15600 },
  { name: 'Pop Culture', emoji: '🎬', count: 13200 },
  { name: 'Animals', emoji: '🐾', count: 12800 },
  { name: 'Work', emoji: '💼', count: 11400 },
  { name: 'Wholesome', emoji: '🌟', count: 9200 },
  { name: 'Chaos', emoji: '🌀', count: 8800 },
]

export function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return n.toString()
}

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h`
  return `${Math.floor(h / 24)}d`
}
