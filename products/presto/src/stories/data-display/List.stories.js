/** DATA DISPLAY / List → Quasar: QList + QItem + QItemSection (native compound) */
export default {
  title: 'Design System/Components/Layout & Structure/List',
  id: 'presto-booking-components-layout-structure-list',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A list is a column of rows that belong together. There are two on this page: room options with a price on each row, and a short run of amenities.

## Design
It's Quasar's **QList**, **QItem** and **QItemSection**, with nothing added. Room Options is the bordered kind with separators, where a row is an icon, a title, a caption and the price off to the side. Amenities is the \`dense\` kind, an icon and one line of text.

## Rules
- Use a list when the guest is scanning rows made of an icon, a title, a line of detail and maybe an action. Rooms and amenities, for instance.
- If the data has several columns and needs sorting, that's a **Table**.

## Implementation
\`List → QList + QItem + QItemSection\` (native).
` } } },
}
export const RoomOptions = {
  name: 'Room Options',
  render: () => ({ template: `
    <q-list bordered separator style="max-width:380px;border-radius:12px;overflow:hidden">
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="king_bed" /></q-item-section>
        <q-item-section>
          <q-item-label>Deluxe King</q-item-label>
          <q-item-label caption>Free cancellation · Breakfast included</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">$189</div></q-item-section>
      </q-item>
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="single_bed" /></q-item-section>
        <q-item-section>
          <q-item-label>Twin/Double</q-item-label>
          <q-item-label caption>Non-refundable</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">$149</div></q-item-section>
      </q-item>
      <q-item clickable v-ripple>
        <q-item-section avatar><q-icon color="primary" name="bedroom_parent" /></q-item-section>
        <q-item-section>
          <q-item-label>Ocean View Suite</q-item-label>
          <q-item-label caption>Balcony · Sea view</q-item-label>
        </q-item-section>
        <q-item-section side><div class="text-weight-medium">$329</div></q-item-section>
      </q-item>
    </q-list>` }),
}
export const Amenities = {
  render: () => ({ template: `
    <q-list dense style="max-width:280px">
      <q-item><q-item-section avatar><q-icon color="positive" name="wifi" /></q-item-section><q-item-section>Free WiFi</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="free_breakfast" /></q-item-section><q-item-section>Breakfast included</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="pool" /></q-item-section><q-item-section>Outdoor pool</q-item-section></q-item>
      <q-item><q-item-section avatar><q-icon color="positive" name="local_parking" /></q-item-section><q-item-section>Free parking</q-item-section></q-item>
    </q-list>` }),
}
