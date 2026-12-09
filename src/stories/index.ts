import type { Story } from '../types'
import { flannan } from './flannan'

/** Every case in the library, in the order shown on the home screen. */
export const STORIES: Story[] = [
  flannan,
  {
    id: 'hinterkaifeck',
    title: 'Hinterkaifeck',
    year: '1922',
    place: 'Bavaria, Germany',
    tagline: 'A remote farm. Footprints in the snow lead in, and none lead out.',
    status: 'soon',
    chapters: [],
  },
]
