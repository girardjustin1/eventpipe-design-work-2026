// DATA DISPLAY / List Item — the standard row (leading + title/subtitle + trailing).
import DsListItem from '../../components/DsListItem.vue'
import DsRating from '../../components/DsRating.vue'

export default {
  title: 'Design System/Components/Layout & Structure/List Item',
  id: 'presto-booking-components-layout-structure-list-item',
  component: DsListItem,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    icon: { control: 'text' },
    chevron: { control: 'boolean' },
    bordered: { control: 'boolean' },
    clickable: { control: 'boolean' },
    iconTone: { control: 'inline-radio', options: ['neutral', 'brand'] },
  },
  args: { title: 'Payment methods', subtitle: 'View saved payment methods', icon: 'credit_card', chevron: true, bordered: true, clickable: true, iconTone: 'neutral' },
  parameters: { docs: { description: { component: `
## Overview
List Item is one row. Something leads on the left, a title sits over a subtitle, and whatever trails goes off to the right. This page builds three things out of it: an account-style menu, a saved hotel with a thumbnail and a rating, and a flush run of help links.

## Design
There's only room for one thing in the lead. An \`image\` wins, and it shows as a 56 px thumbnail. Failing that it's the \`icon\`, in a 40 px circle that \`iconTone\` turns from neutral gray to the brand fill, and the \`leading\` slot is what's left when you've set neither.

\`bordered\` is on unless you turn it off, so every row is its own bordered box. **Flush** is the example with it off, where the rows share one container.

\`clickable\` makes the row a real \`button\` with a hover background, and it emits \`click\`. Leave it off and the row's a \`div\`.

## Implementation
The file is \`DsListItem.vue\`. It has slots for \`leading\`, \`title\`, \`subtitle\` and \`trailing\`, and a default slot that lands under the subtitle. \`chevron\` puts a chevron at the far right.

\`\`\`html
<ds-list-item title="Payment methods" subtitle="View saved cards" icon="credit_card" chevron clickable />
\`\`\`
` } } },
}

export const Basic = {
  render: (args) => ({ components: { DsListItem }, setup: () => ({ args }), template: `<div style="max-width:440px"><ds-list-item v-bind="args" /></div>` }),
}

/** An account-style menu built from rows. */
export const Menu = {
  render: () => ({
    components: { DsListItem },
    template: `
      <div style="max-width:440px;display:flex;flex-direction:column;gap:10px">
        <ds-list-item title="Profile" subtitle="Your personal details and travel documents" icon="person" chevron clickable />
        <ds-list-item title="Communications" subtitle="Control which notifications you get" icon="mail" chevron clickable />
        <ds-list-item title="Payment methods" subtitle="View saved payment methods" icon="credit_card" chevron clickable />
        <ds-list-item title="Security and settings" subtitle="Update your email or password" icon="settings" chevron clickable />
      </div>`,
  }),
}

/** With a thumbnail + a trailing rating (saved-items style). */
export const WithThumbnailAndTrailing = {
  name: 'Thumbnail + trailing',
  render: () => ({
    components: { DsListItem, DsRating },
    setup: () => ({ img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=70' }),
    template: `
      <div style="max-width:440px">
        <ds-list-item title="Hampton Inn Boston-Logan" :image="img">
          <template #subtitle><ds-rating :score="3.8" :max="5" :reviews="3254" size="sm" /></template>
          <template #trailing><q-icon name="star" size="20px" style="color:var(--ds-color-background-brand-bold)" /></template>
        </ds-list-item>
      </div>`,
  }),
}

/** Flush rows (no border) for dense lists. */
export const Flush = {
  render: () => ({
    components: { DsListItem },
    template: `
      <div style="max-width:440px;border:1px solid var(--ds-color-border);border-radius:var(--ds-radius-lg);padding:4px 16px">
        <ds-list-item :bordered="false" title="Chat now" icon="forum" chevron clickable />
        <ds-list-item :bordered="false" title="Visit the Help Center" icon="help_outline" chevron clickable />
        <ds-list-item :bordered="false" title="Share your feedback" icon="rate_review" chevron clickable />
      </div>`,
  }),
}
