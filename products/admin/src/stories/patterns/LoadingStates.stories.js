/** PATTERNS / Loading States → Skeleton / InnerLoading / Progress (composition) */
import { ref } from 'vue'
import exterior from '../../../../shared/hotel/exterior-02.jpg'
export default {
  id: 'eventpipe-admin-components-feedback-status-loading-states', title: 'Design System/Components/Feedback & Status/Loading States',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
This page is about picking the wait indicator that fits the wait you've got.

## Design
There's only one example on it, and it's the skeleton case. You get a card with a toggle above it, and pressing the toggle swaps the card between its loading view and its loaded view. The card is a hotel record like the ones on the Hotels list, with the hotel's photo, its name and its address. While it's loading, a 140 px block stands in for the photo, and two text lines stand in for the name and the address.

If you want to see inner loading, its example is on the **Backdrop** page.

## Rules
- Use a **Skeleton** for the first load of content.
- Use inner loading, which is Quasar's \`QInnerLoading\`, to refresh content that's already in place.
- Use **Progress** for a task that's long or has a known length.

## Implementation
The example is \`QSkeleton\` inside a \`QCard\`, and a \`v-if\` switches between the two views.
` } } },
}
export const SkeletonToContent = {
  render: () => ({ setup: () => ({ loading: ref(true), exterior }), template: `
    <div style="max-width:340px">
      <q-btn dense flat color="primary" :label="loading ? 'Show loaded' : 'Show loading'" @click="loading=!loading" class="q-mb-sm" />
      <q-card>
        <template v-if="loading">
          <q-skeleton height="140px" square />
          <q-card-section><q-skeleton type="text" class="text-h6" /><q-skeleton type="text" width="60%" /></q-card-section>
        </template>
        <template v-else>
          <q-img :src="exterior" height="140px" />
          <q-card-section><div class="text-h6">Hilton Garden Inn Columbia</div><div class="text-grey-7">8241 Snowden River Parkway, Columbia, MD</div></q-card-section>
        </template>
      </q-card>
    </div>` }),
}
