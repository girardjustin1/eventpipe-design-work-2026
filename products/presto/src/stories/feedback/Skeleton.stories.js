/** FEEDBACK / Skeleton → Quasar: QSkeleton (native) */
export default {
  title: 'Design System/Components/Feedback & Status/Skeleton',
  id: 'presto-booking-components-feedback-status-skeleton',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A skeleton holds the place of content that hasn't loaded yet, in roughly the shape that content is going to take. The guest sees it on Browse Hotels, where the results column shows four skeleton cards while the hotels load.

## Design
It's Quasar's **QSkeleton**, and the \`type\` prop picks the shape: \`text\` is a line, \`QBtn\` a button and \`QAvatar\` a circle. Without \`type\` it's a block, sized with \`height\` and \`width\`.

There are two examples. **Card** is a placeholder for a card, with a 160 px image block, two text lines and two buttons. **List Rows** is three rows, and each row is an avatar with two lines next to it.

## Rules
- Use it for the first load of a card, list or table whose layout is known.
- Progress on an action is **Progress**.
- A quick toggle gets no loader at all.

## Implementation
The mapping is \`Skeleton → QSkeleton\` with no wrapper. If you want to see it used, the Browse Hotels skeletons are each laid out like a hotel card, and what they add is \`animation\` set to \`wave\`, which the examples on this page don't have.
` } } },
}
export const Card = {
  render: () => ({ template: `
    <q-card style="max-width:320px">
      <q-skeleton height="160px" square />
      <q-card-section>
        <q-skeleton type="text" class="text-h6" />
        <q-skeleton type="text" width="60%" />
        <div class="row q-gutter-sm q-mt-sm"><q-skeleton type="QBtn" /><q-skeleton type="QBtn" /></div>
      </q-card-section>
    </q-card>` }),
}
export const ListRows = {
  render: () => ({ template: `
    <q-list style="max-width:360px">
      <q-item v-for="n in 3" :key="n">
        <q-item-section avatar><q-skeleton type="QAvatar" /></q-item-section>
        <q-item-section><q-skeleton type="text" /><q-skeleton type="text" width="50%" /></q-item-section>
      </q-item>
    </q-list>` }),
}
