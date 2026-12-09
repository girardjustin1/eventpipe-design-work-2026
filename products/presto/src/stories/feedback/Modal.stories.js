// FEEDBACK / Modal — DsModal, the canonical centered dialog shell.
import { ref } from 'vue'
import DsModal from '../../components/DsModal.vue'

export default {
  title: 'Design System/Components/Actions/Modal',
  id: 'presto-booking-components-actions-modal',
  component: DsModal,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: `
## Overview
A modal is the centered dialog: the page dims and a card opens in the middle of it. On the booking site the guest gets one for availability, for all filters, for the full-screen hotel map and for price details.

## Design
**DsModal** owns the parts every dialog repeats, so a feature dialog only has to describe its content. Those parts are the backdrop, the centered card, the header with its close button, Esc and click-outside to close, and the scroll lock on the page behind it.

It teleports to \`<body>\`, which keeps it clear of a parent's stacking context. On a screen 640 px wide or less the card fills the whole screen.

There are five sizes and they're all maximum widths: \`sm\` is 440 px, \`md\` is 600, \`lg\` is 1040 and \`xl\` is 1200. The fifth, \`fullscreen\`, is up to 1200 px wide and 840 px tall.

## Rules
- A modal is for a task with its own content, such as a form, details or a map. A single yes-or-no decision with nothing to fill in is a **Dialog**.
- A task that stands on its own goes in a modal. When the person still needs the page behind it, use a **Side Panel**.
- A \`persistent\` modal ignores Esc and clicks on the backdrop, so give it a control of its own to close it.

## Implementation
The component is \`DsModal.vue\`. Seven components in this Storybook are built on it: \`AvailabilityDialog\`, \`AllFiltersDialog\`, \`MapDialog\`, \`PriceDetailsDialog\`, \`PropertyFacts\`, \`FilterRail\` and \`SortDropdown\`.

**Props:** \`modelValue\` (v-model), \`title\`, \`subtitle\`, \`ariaLabel\`, \`size\` (\`sm | md | lg | xl | fullscreen\`, default \`md\`), \`headerAlign\` (\`left | center\`), \`persistent\`, \`flush\`, \`hideHeader\`, \`hideClose\`, \`zIndex\`.

**Slots:** default (body), \`#header\` (replaces the title block), \`#footer\` (a footer bar that stays pinned; receives \`{ close }\`).

The card is a \`role="dialog"\` with \`aria-modal="true"\`, and its label is \`ariaLabel\`, or the title when that's empty.

On a Storybook docs page the modal renders in place, inside its example box, and leaves the page scroll alone.
` } } },
}

const trigger = `
  <button type="button" @click="open = true" style="display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border:1px solid var(--ds-color-border-bold);border-radius:10px;background:var(--ds-color-surface);color:var(--ds-color-text);font-weight:600;cursor:pointer;font-family:inherit">Open modal</button>`

const frame = (inner) => `<div style="min-height:100vh;background:var(--ds-palette-neutral-100);padding:40px">${trigger}${inner}</div>`

/** A title and a body at `size="sm"`. The default size is `md`. */
export const Default = {
  render: () => ({
    components: { DsModal },
    setup: () => ({ open: ref(true) }),
    template: frame(`
      <ds-modal v-model="open" title="Cancel reservation?" size="sm">
        <p style="margin:0;color:var(--ds-color-text-subtle);line-height:1.5">This frees the held rooms back into inventory. You can rebook later, but the current rate isn't guaranteed.</p>
      </ds-modal>`),
  }),
}

/** With a footer that stays pinned. The `#footer` slot receives `{ close }`, so
 *  its actions can close the modal without state of their own. */
export const WithFooter = {
  render: () => ({
    components: { DsModal },
    setup: () => ({ open: ref(true) }),
    template: frame(`
      <ds-modal v-model="open" title="Filters" header-align="center" size="md">
        <p style="margin:0 0 12px;color:var(--ds-color-text-subtle);line-height:1.5">Body content scrolls; the header and footer stay pinned.</p>
        <div v-for="n in 8" :key="n" style="padding:16px 0;border-top:1px solid var(--ds-color-border);color:var(--ds-color-text)">Filter section {{ n }}</div>
        <template #footer="{ close }">
          <button type="button" @click="close" style="background:none;border:0;font:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px;color:var(--ds-color-text);cursor:pointer">Clear all</button>
          <button type="button" @click="close" style="height:48px;padding:0 24px;border:0;border-radius:var(--ds-radius-md);background:var(--ds-color-background-brand-bold);color:#fff;font:inherit;font-weight:600;cursor:pointer">Show 248 results</button>
        </template>
      </ds-modal>`),
  }),
}

/** `size="lg"` with a subtitle in the header. */
export const LargeWithSubtitle = {
  render: () => ({
    components: { DsModal },
    setup: () => ({ open: ref(true) }),
    template: frame(`
      <ds-modal v-model="open" title="Availability" subtitle="Hilton Orlando · 4 room types" size="lg">
        <div style="height:320px;display:flex;align-items:center;justify-content:center;color:var(--ds-color-text-subtle);border:1px dashed var(--ds-color-border);border-radius:var(--ds-radius-md)">Wide content area</div>
      </ds-modal>`),
  }),
}

/** `persistent`: backdrop clicks and Esc are ignored, so the modal needs a
 *  control of its own to close it. */
export const Persistent = {
  render: () => ({
    components: { DsModal },
    setup: () => ({ open: ref(true) }),
    template: frame(`
      <ds-modal v-model="open" title="Processing payment…" size="sm" persistent>
        <p style="margin:0;color:var(--ds-color-text-subtle);line-height:1.5">Backdrop and ESC are disabled while this is open. Provide an explicit action to close it.</p>
        <button type="button" @click="open = false" style="margin-top:16px;height:44px;padding:0 20px;border:0;border-radius:var(--ds-radius-md);background:var(--ds-color-background-brand-bold);color:#fff;font:inherit;font-weight:600;cursor:pointer">Done</button>
      </ds-modal>`),
  }),
}
