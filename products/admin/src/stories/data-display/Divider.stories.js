/** DATA DISPLAY / Divider → Quasar: QSeparator (native alias) */
export default {
  id: 'eventpipe-admin-components-layout-structure-divider', title: 'Design System/Components/Layout & Structure/Divider',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A divider is the thin line between two groups of content. Quasar's name for it is **QSeparator**. Divider is what the design system calls it.

## Design
One thing's been done to it. \`app.scss\` points the line at \`--ds-color-border\`, so every plain divider comes out as the same light line. Put \`color="primary"\` on one and it still turns blue, because Quasar's color class wins.

**Labeled** is a bold label with a rule after it that fills whatever width is left. If you want that as a component, it's **Section Header** with \`variant="section"\`.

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

/** Labeled divider: a leading label with a rule filling the remaining width,
 *  as in "Select Reservations to Move". The blue accent version is
 *  **Section Header** with `variant="section"`. */
export const Labeled = {
  render: () => ({ template: `
    <div class="column q-gutter-lg" style="max-width:640px">
      <div class="row items-center no-wrap" style="gap:16px">
        <span class="text-weight-bold text-primary" style="white-space:nowrap">Select Reservations to Move</span>
        <q-separator style="flex:1" />
      </div>
      <div class="row items-center no-wrap" style="gap:16px">
        <span class="text-weight-bold" style="white-space:nowrap">Details</span>
        <q-separator style="flex:1" />
      </div>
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
