/** FEEDBACK / Backdrop → Quasar: Loading plugin / QInnerLoading (composable: useBackdrop) */
import { useQuasar } from 'quasar'
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Actions/Backdrop',
  id: 'presto-booking-components-actions-backdrop',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A backdrop is the dimmed layer that covers the screen and blocks it while the guest waits on something. There are two examples on this page, one that covers the whole screen while a payment is processing and one that covers a single card.

## Design
Neither is custom. The full-screen one is Quasar's Loading plugin and the card one is **QInnerLoading**. Both are used with no changes.

## Rules
- It's for a wait that has to block, a payment being processed or an order being finalized.
- A wait that doesn't have to block isn't a backdrop, it's a **Progress** or a **Skeleton**.

## Implementation
\`Backdrop → Loading plugin\` for the whole screen, and the story calls \`$q.loading.show()\` to put it up and \`$q.loading.hide()\` to take it down. Scoped to one container it's \`QInnerLoading\`. The Loading plugin is registered in \`.storybook/preview.js\`.
` } } },
}
export const GlobalLoading = {
  render: () => ({
    setup() {
      const $q = useQuasar()
      const show = () => { $q.loading.show({ message: 'Processing payment…' }); setTimeout(() => $q.loading.hide(), 1800) }
      return { show }
    },
    template: `<q-btn color="primary" label="Show full-screen backdrop" @click="show" />`,
  }),
}
export const ScopedInner = {
  render: () => ({ setup: () => ({ loading: ref(true) }), template: `
    <q-card style="max-width:320px;min-height:160px" class="flex flex-center">
      <div class="text-grey">Card content</div>
      <q-inner-loading :showing="loading" color="primary" label="Loading…" />
      <q-btn class="absolute-bottom q-ma-sm" dense flat label="Toggle" @click="loading=!loading" />
    </q-card>` }),
}
