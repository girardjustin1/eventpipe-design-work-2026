/** INPUTS / Rating → Quasar: QRating (native) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-rating', title: 'Design System/Components/Forms/Rating',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Rating takes a score, or shows one, as a row of icons. All three examples here borrow booking content: a five-star input, a read-only 4.5 with a review count, and a "How was your stay?" prompt.

## Design
It's Quasar's **QRating**, used directly. Two things are changed in \`app.scss\`: the icons lose Quasar's text shadow, and the default color is the brand primary where Quasar ships amber.

The read-only example sets \`icon-half\`, so 4.5 draws as four stars and a half. The review prompt swaps the stars for faces, using \`icon\` and \`icon-selected\`.

## Rules
- Use it for a star score on a listing, or to collect a review after a stay.
- For a precise number, use **Slider** or **Text Field**.
- Add \`readonly\` when the score is only shown.

## Implementation
\`Rating → QRating\` (native). In this Storybook QRating is used on this page only. To show a review score in a compact form there's a read-only component, \`DsRating\`, and one of the **List Item** examples has it under the title.
` } } },
}

export const StarRating = {
  render: () => ({ setup: () => ({ v: ref(4) }), template: `<q-rating v-model="v" :max="5" size="2em" color="primary" />` }),
}

export const PropertyScore = {
  parameters: { docs: { description: { story: 'Read-only average rating shown on a hotel listing.' } } },
  render: () => ({ template: `
    <div class="row items-center q-gutter-sm">
      <q-rating :model-value="4.5" :max="5" size="1.6em" color="primary" icon="star" icon-half="star_half" readonly />
      <span class="text-body2 text-grey-8">4.5 · 1,284 reviews</span>
    </div>` }),
}

export const ReviewInput = {
  render: () => ({ setup: () => ({ v: ref(0) }), template: `
    <div class="column q-gutter-sm">
      <div class="text-body2">How was your stay?</div>
      <q-rating v-model="v" :max="5" size="2.2em" icon="sentiment_dissatisfied" icon-selected="sentiment_very_satisfied" color="primary" />
    </div>` }),
}
