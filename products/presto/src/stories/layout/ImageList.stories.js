/** LAYOUT / Image List → custom DsImageList (QImg-based) */
import DsImageList from '../../components/DsImageList.vue'
// Sample hotel photos (see products/shared/hotel/CREDITS.md).
import lobby from '../../../../shared/hotel/lobby-01.jpg'
import deluxeKing from '../../../../shared/hotel/rooms-01.jpg'
import pool from '../../../../shared/hotel/pool-01.jpg'
import oceanSuite from '../../../../shared/hotel/suites-02.jpg'
import spa from '../../../../shared/hotel/spa-01.jpg'
import restaurant from '../../../../shared/hotel/dining-02.jpg'

const items = [
  { src: lobby, title: 'Lobby' },
  { src: deluxeKing, title: 'Deluxe King' },
  { src: pool, title: 'Pool' },
  { src: oceanSuite, title: 'Ocean Suite' },
  { src: spa, title: 'Spa' },
  { src: restaurant, title: 'Restaurant' },
]
export default {
  title: 'Design System/Components/Media & Visuals/Image List',
  id: 'presto-booking-components-media-visuals-image-list',
  component: DsImageList,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A responsive grid of images with optional captions (hotel photo galleries: rooms, pool, dining).
No Quasar equivalent → custom \`DsImageList\` built on QImg.

## When to use
- Visual browsing of many images of equal importance.

## Quasar mapping
\`Image List → custom (DsImageList)\` over \`QImg\`.
` } } },
  argTypes: { cols: { control: { type: 'range', min: 2, max: 5 } } },
  args: { cols: 3 },
}
export const Basic = {
  render: (args) => ({ components: { DsImageList }, setup: () => ({ args, items }), template: `<ds-image-list :items="items" :cols="args.cols" style="max-width:520px" />` }),
}
