import { samplePosts } from '../data/sample-feed'
import type { FeedPost, PostKind } from '../types/feed'

/** Feed state shared by the app's components. In-memory only until the API exists. */
export const useAppFeed = () => {
  const posts = useState<FeedPost[]>('app-feed-posts', () => structuredClone(samplePosts))
  const filter = useState<PostKind | 'all'>('app-feed-filter', () => 'all')

  const visiblePosts = computed(() =>
    filter.value === 'all' ? posts.value : posts.value.filter(p => p.kind === filter.value),
  )

  const addPost = (text: string, kind: PostKind) => {
    posts.value.unshift({
      id: `own-${Date.now()}`,
      startup: null,
      kind,
      hoursAgo: 0,
      text,
      supports: 0,
      supported: false,
    })
    // Never let the active filter hide what was just posted
    if (filter.value !== kind) filter.value = 'all'
  }

  const toggleSupport = (id: string) => {
    const post = posts.value.find(p => p.id === id)
    if (!post) return
    post.supported = !post.supported
    post.supports += post.supported ? 1 : -1
  }

  return { filter, visiblePosts, addPost, toggleSupport }
}
