export type LocalizedText = { tr: string; en: string }

export const POST_KINDS = ['launch', 'hiring', 'milestone'] as const
export type PostKind = (typeof POST_KINDS)[number]

/** How far along a startup is, in order */
export const STAGES = ['idea', 'prototype', 'users', 'revenue'] as const
export type Stage = (typeof STAGES)[number]

export type Startup = {
  id: string
  name: string
  tagline: LocalizedText
  stage: Stage
  color: string
}

export type FeedPost = {
  id: string
  /** null: written by the visitor in this preview */
  startup: Startup | null
  kind: PostKind
  hoursAgo: number
  text: string | LocalizedText
  roles?: LocalizedText[]
  supports: number
  supported: boolean
}
