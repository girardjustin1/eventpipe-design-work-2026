/** APPLICATION COMPONENTS / Carousel → Quasar QCarousel. */
import { ref } from 'vue'

export default {
  id: 'eventpipe-admin-components-media-visuals-carousel', title: 'Design System/Components/Media & Visuals/Carousel',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A carousel shows one panel at a time, and someone steps through the rest with the arrows or the dots.

## Design
There's nothing custom here. It's Quasar's **QCarousel**, and the two examples switch on most of what it offers: arrows, the row of dots along the bottom, swiping, and looping so the last panel leads back round to the first. They're 260 px tall, they stop growing at 520 px wide, and the corners come from \`--ds-radius-lg\`.

In the **Autoplay** example it also moves on by itself every three seconds.

## Rules
- Use it for a short set of panels to step through: onboarding, an image gallery, feature highlights.

## Implementation
\`Carousel → QCarousel\`, with a \`QCarouselSlide\` for each panel. QCarousel appears nowhere else in the admin Storybook.
` } } },
}

const slides = [
  { name: 1, color: 'var(--ds-palette-azure-600)', label: 'Welcome to EventPipe' },
  { name: 2, color: 'var(--ds-palette-azure-700)', label: 'Manage inventory requests' },
  { name: 3, color: 'var(--ds-palette-navy-900)', label: 'Move reservations with ease' },
]

export const Basic = {
  render: () => ({ setup: () => ({ slide: ref(1), slides }), template: `
    <q-carousel v-model="slide" animated arrows navigation infinite swipeable
      height="260px" style="max-width:520px; border-radius:var(--ds-radius-lg); overflow:hidden;">
      <q-carousel-slide v-for="s in slides" :key="s.name" :name="s.name"
        class="column flex-center text-white" :style="{ background: s.color }">
        <div class="text-h5">{{ s.label }}</div>
      </q-carousel-slide>
    </q-carousel>` }),
}

export const Autoplay = {
  parameters: { docs: { description: { story: 'Moves on by itself every three seconds. The dots along the bottom still work.' } } },
  render: () => ({ setup: () => ({ slide: ref(1), slides }), template: `
    <q-carousel v-model="slide" animated arrows navigation infinite swipeable :autoplay="3000"
      height="260px" style="max-width:520px; border-radius:var(--ds-radius-lg); overflow:hidden;">
      <q-carousel-slide v-for="s in slides" :key="s.name" :name="s.name"
        class="column flex-center text-white" :style="{ background: s.color }">
        <div class="text-h6">Slide {{ s.name }}</div>
      </q-carousel-slide>
    </q-carousel>` }),
}
