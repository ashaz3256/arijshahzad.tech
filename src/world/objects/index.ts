import type { ComponentType } from 'react'
import { CoatRack, WelcomeMat } from './hallway.tsx'
import { Bookshelf, Sofa, Toolbox, TrophyShelf } from './living.tsx'
import { Headset, Laptop, Whiteboard } from './office.tsx'
import { DeskPc, WallScreen } from './study.tsx'
import { CardTable, CarRamp, RcCar, RobotsTable } from './workshop.tsx'

/** The model for each furniture id in layout.ts. Anything missing here falls back to a plain box. */
export const MODELS: Record<string, ComponentType> = {
  'welcome-mat': WelcomeMat,
  'coat-rack': CoatRack,
  'rc-car': RcCar,
  'car-ramp': CarRamp,
  'robots-table': RobotsTable,
  'card-table': CardTable,
  'desk-pc': DeskPc,
  'wall-screen': WallScreen,
  laptop: Laptop,
  headset: Headset,
  whiteboard: Whiteboard,
  bookshelf: Bookshelf,
  'trophy-shelf': TrophyShelf,
  toolbox: Toolbox,
  sofa: Sofa,
}
