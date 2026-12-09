/** DATA DISPLAY / List → Quasar: QList + QItem + QItemSection (native compound) */
export default {
  id: 'eventpipe-admin-components-layout-structure-list', title: 'Design System/Components/Layout & Structure/List',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A list is a column of rows that belong together. There are two on this page: a hotel's room block, with the pickup for each room type, and the amenities on a hotel record.

## Design
It's Quasar's **QList**, **QItem** and **QItemSection**, with nothing added. Room Block is the bordered kind with separators, where a row is an icon, a room type, a caption with the block size and group rate, and the rooms picked up off to the side. Amenities is the \`dense\` kind, an icon and one line of text.

## Rules
- Use a list when someone is scanning rows made of an icon, a title, a line of detail and maybe an action. Room types in a block and hotel amenities, for instance.
- If the data has several columns and needs sorting, that's a **Table**.

## Implementation
\`List → QList + QItem + QItemSection\` (native).
` } } },
}
export const RoomOptions = {
  name: 'Room Block',
  render: () => ({ template: `
    <q-list bordered separator style="max-width:380px;border-radius:12px;overflow:hidden">
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="king_bed" /></q-item-section>
        <q-item-section>
          <q-item-label>King Suite</q-item-label>
          <q-item-label caption>20 rooms · $229 group rate</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">7 / 20</div></q-item-section>
      </q-item>
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="single_bed" /></q-item-section>
        <q-item-section>
          <q-item-label>Two Double Beds</q-item-label>
          <q-item-label caption>40 rooms · $159 group rate</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">31 / 40</div></q-item-section>
      </q-item>
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="bedroom_parent" /></q-item-section>
        <q-item-section>
          <q-item-label>Two Queen Beds</q-item-label>
          <q-item-label caption>60 rooms · $169 group rate</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">48 / 60</div></q-item-section>
      </q-item>
    </q-list>` }),
}
export const Amenities = {
  render: () => ({ template: `
    <q-list dense style="max-width:280px">
      <q-item><q-item-section avatar><q-icon color="positive" name="smoke_free" /></q-item-section><q-item-section>100% Smoke-Free Hotel</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="luggage" /></q-item-section><q-item-section>Baggage Storage</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="celebration" /></q-item-section><q-item-section>Banquet Space</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="local_atm" /></q-item-section><q-item-section>ATM On-site</q-item-section></q-item>
    </q-list>` }),
}
