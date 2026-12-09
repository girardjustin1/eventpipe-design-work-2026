/** DATA DISPLAY / Divider → Quasar: QSeparator (native alias) */
export default {
  title: 'Design System/Components/Layout & Structure/Divider',
  id: 'presto-booking-components-layout-structure-divider',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A divider is the thin line between two groups of content. Quasar's name for it is **QSeparator**, and Divider is what the design system calls it.

## Design
It's QSeparator, and it lies flat unless you add \`vertical\`. One of the lines in the first example has \`color="primary"\` on it, and the rest are left on Quasar's default color.

## Rules
- It goes between list sections, between toolbar groups, and between the regions of a card.

## Implementation
\`Divider → QSeparator\` (native). The name is the only thing that's aliased, so in a template you still write \`q-separator\`.
` } } },
}
export const Horizontal = {
  render: () => ({ template: `
    <div style="max-width:320px">
      <div>Above</div>
      <q-separator class="q-my-md" />
      <div>Below</div>
      <q-separator class="q-my-md" color="primary" />
      <div>After colored divider</div>
    </div>` }),
}
export const Vertical = {
  render: () => ({ template: `
    <div class="row items-center" style="height:40px">
      <span>Left</span>
      <q-separator vertical class="q-mx-md" />
      <span>Middle</span>
      <q-separator vertical class="q-mx-md" />
      <span>Right</span>
    </div>` }),
}
