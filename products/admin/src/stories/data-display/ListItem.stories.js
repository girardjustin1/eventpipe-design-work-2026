// DATA DISPLAY / List Item — the standard row (leading + title/subtitle + trailing).
import DsListItem from '../../components/DsListItem.vue'
import DsRating from '../../components/DsRating.vue'

export default {
  id: 'eventpipe-admin-components-layout-structure-list-item', title: 'Design System/Components/Layout & Structure/List Item',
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
  args: { title: 'Payout account', subtitle: 'The bank account that receives your payouts', icon: 'account_balance', chevron: true, bordered: true, clickable: true, iconTone: 'neutral' },
  parameters: { docs: { description: { component: `
## Overview
List Item is one row. Something leads on the left, a title sits over a subtitle, and whatever trails goes off to the right. This page builds three things out of it: a staff account menu, an event hotel with a thumbnail, a review score and its room-block pickup, and a flush run of event shortcuts.

## Design
There's only room for one thing in the lead. An \`image\` wins, and it shows as a 56 px thumbnail. Failing that it's the \`icon\`, in a 40 px circle that \`iconTone\` turns from neutral gray to the brand fill, and the \`leading\` slot is what's left when you've set neither.

\`bordered\` is on unless you turn it off, so every row is its own bordered box. **Flush** is the example with it off, where the rows share one container.

\`clickable\` makes the row a real \`button\` with a hover background, and it emits \`click\`. Leave it off and the row's a \`div\`.

The notification rows in this repo, \`NotificationRow.vue\`, are built on it with the border off.

## Implementation
The file is \`DsListItem.vue\`. It has slots for \`leading\`, \`title\`, \`subtitle\` and \`trailing\`, and a default slot that lands under the subtitle. \`chevron\` puts a chevron at the far right.

\`\`\`html
<ds-list-item title="Payout account" subtitle="The bank account that receives your payouts" icon="account_balance" chevron clickable />
\`\`\`
` } } },
}

export const Basic = {
  render: (args) => ({ components: { DsListItem }, setup: () => ({ args }), template: `<div style="max-width:440px"><ds-list-item v-bind="args" /></div>` }),
}

/** A staff account menu built from rows. */
export const Menu = {
  render: () => ({
    components: { DsListItem },
    template: `
      <div style="max-width:440px;display:flex;flex-direction:column;gap:10px">
        <ds-list-item title="Profile" subtitle="Your name, job title and phone number" icon="person" chevron clickable />
        <ds-list-item title="Notifications" subtitle="Choose which reservation and payout emails you get" icon="mail" chevron clickable />
        <ds-list-item title="Payout account" subtitle="The bank account that receives your payouts" icon="account_balance" chevron clickable />
        <ds-list-item title="Sign-in and security" subtitle="Update your email, password or passkeys" icon="settings" chevron clickable />
      </div>`,
  }),
}

/** A hotel in an event, with a thumbnail, its review score and its room-block pickup trailing. */
export const WithThumbnailAndTrailing = {
  name: 'Thumbnail + trailing',
  render: () => ({
    components: { DsListItem, DsRating },
    setup: () => ({ img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=70' }),
    template: `
      <div style="max-width:440px">
        <ds-list-item title="Hilton Garden Inn Columbia" :image="img">
          <template #subtitle><ds-rating :score="4.2" :max="5" :reviews="1486" size="sm" /></template>
          <template #trailing><span style="font-size:0.875rem;font-weight:600;color:var(--ds-color-text-subtle);white-space:nowrap">86 / 120 rooms</span></template>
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
        <ds-list-item :bordered="false" title="Room blocks" icon="king_bed" chevron clickable />
        <ds-list-item :bordered="false" title="Reservations" icon="receipt_long" chevron clickable />
        <ds-list-item :bordered="false" title="Pickup report" icon="bar_chart" chevron clickable />
      </div>`,
  }),
}
