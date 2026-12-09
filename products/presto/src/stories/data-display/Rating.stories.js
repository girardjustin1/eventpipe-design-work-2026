// DATA DISPLAY / Rating — read-only review-score display.
import DsRating from '../../components/DsRating.vue'

export default {
  title: 'Design System/Components/Media & Visuals/Rating',
  id: 'presto-booking-components-media-visuals-rating',
  component: DsRating,
  tags: ['autodocs'],
  argTypes: {
    score: { control: 'text' },
    max: { control: 'inline-radio', options: [5, 10] },
    reviews: { control: 'number' },
    label: { control: 'text' },
    showStar: { control: 'boolean' },
    showMax: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { score: '8.6', max: 10, reviews: 1234, label: 'Excellent', showStar: true, showMax: true, size: 'md' },
  parameters: { docs: { description: { component: `
## Overview
Rating is the review score a guest reads but can't change: a star, then something like \`8.6/10 Excellent (1,234)\`. It's on the Hotel Summary Header, and in the availability dialog on Browse Hotels.

## Design
It is built to be the one way a score gets written on listing cards, saved items, the map and the confirmation. In this Storybook those two components are the ones that use it.

The score is bold and the rest is optional: the maximum after the slash, a word like Excellent, and the review count in brackets. The scale is out of 5 unless you set \`max\` to 10. The star is amber, and \`showStar\` turns it off.

## Rules
- To collect a rating from the guest, use **Forms / Rating**.

## Implementation
\`DsRating.vue\`. Props: \`score\` (required), \`max\` (default 5), \`reviews\`, \`label\`, \`showStar\`, \`showMax\` and \`size\` (\`sm\`, \`md\` or \`lg\`).

\`\`\`html
<ds-rating :score="3.8" :max="5" :reviews="3254" />
<ds-rating :score="8.6" :max="10" label="Excellent" :reviews="1234" />
\`\`\`
` } } },
}

export const Basic = {
  render: (args) => ({ components: { DsRating }, setup: () => ({ args }), template: `<ds-rating v-bind="args" />` }),
}

export const Scales = {
  render: () => ({
    components: { DsRating },
    template: `<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
      <ds-rating :score="3.8" :max="5" :reviews="3254" />
      <ds-rating :score="8.6" :max="10" label="Excellent" :reviews="1234" />
      <ds-rating :score="4.9" :max="5" />
    </div>`,
  }),
}

export const Sizes = {
  render: () => ({
    components: { DsRating },
    template: `<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">
      <ds-rating size="sm" :score="4.2" :max="5" :reviews="980" />
      <ds-rating size="md" :score="4.2" :max="5" :reviews="980" />
      <ds-rating size="lg" :score="4.2" :max="5" :reviews="980" />
    </div>`,
  }),
}
