import type { Story } from '../../types'
import { ColdOpen, TheRock, DarkNights, TheSearch, WestLanding, LegendOrRecord, Theories, Epilogue } from './scenes'

export const flannan: Story = {
  id: 'flannan-isles',
  title: 'The Keepers of Flannan Isle',
  year: '1900',
  place: 'Outer Hebrides, Scotland',
  tagline: 'Three lighthouse keepers vanish from a rock in the Atlantic. One coat is left on its peg.',
  status: 'ready',
  chapters: [
    { id: 'night', kicker: 'Chapter 1 · The night', Scene: ColdOpen },
    { id: 'rock', kicker: 'Chapter 2 · The place and the men', Scene: TheRock },
    { id: 'silence', kicker: 'Chapter 3 · The silence', Scene: DarkNights },
    { id: 'search', kicker: 'Chapter 4 · The search', Scene: TheSearch },
    { id: 'landing', kicker: 'Chapter 5 · The evidence', Scene: WestLanding },
    { id: 'legend', kicker: 'Chapter 6 · The legend', Scene: LegendOrRecord },
    { id: 'theories', kicker: 'Chapter 7 · Your verdict', Scene: Theories },
    { id: 'after', kicker: 'Chapter 8 · Afterwards', Scene: Epilogue },
  ],
}
