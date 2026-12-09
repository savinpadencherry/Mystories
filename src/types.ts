import type { ComponentType } from 'react'

/** One screen of a story. Each chapter owns its picture and its interaction. */
export type Chapter = {
  id: string
  kicker: string
  Scene: ComponentType
}

/** A case in the library. Add a folder under src/stories and register it in src/stories/index.ts. */
export type Story = {
  id: string // used in the URL hash, letters and hyphens only
  title: string
  year: string
  place: string
  tagline: string
  status: 'ready' | 'soon'
  chapters: Chapter[]
}
