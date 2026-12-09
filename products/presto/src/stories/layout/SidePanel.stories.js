// LAYOUT / Side Panel — the standard slide-over chrome (scrim + sliding panel).
import { ref } from 'vue'
import DsSidePanel from '../../components/DsSidePanel.vue'
import DsListItem from '../../components/DsListItem.vue'

export default {
  title: 'Design System/Components/Actions/Side Panel',
  id: 'presto-booking-components-actions-side-panel',
  component: DsSidePanel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: `
## Overview
A side panel is a slide-over. The page dims and a panel slides in from one edge, with a title and a close button, a body that scrolls and an optional footer. On the booking site the guest edits their profile in one.

## Design
It opens and closes through \`v-model\`. A click on the scrim or the Esc key closes it unless it's \`persistent\`, and the page behind can't scroll while it's open.

\`side\` decides where it comes from: \`right\` is the default, \`left\` is the mirror of it, and \`center\` is a full-height sheet in the middle of the screen. The width defaults to 500 px, and on a screen 600 px wide or less the panel takes the full width.

It is built to be the shared shell for slide-overs, and the component comment names the cart fly-out and the profile edit sheet. In this Storybook the profile edit sheet is built on it, as a center sheet, and the cart fly-out has its own markup.

## Rules
- Use a side panel when the person still needs the page behind it for reference. A task that stands on its own goes in a **Modal**.
- The center sheet is for a focused edit form.

## Implementation
The component is \`DsSidePanel.vue\`. Its props are \`modelValue\` (v-model), \`side\`, \`title\`, \`ariaLabel\`, \`width\` and \`persistent\`, and its slots are the default one (body), \`footer\` and \`header-end\`.

\`\`\`html
<ds-side-panel v-model="open" title="Order summary">
  …body…
  <template #footer><q-btn ... /></template>
</ds-side-panel>
\`\`\`

The panel is a \`role="dialog"\` with \`aria-modal="true"\`, and its label is \`ariaLabel\`, or the title when that's empty.

On a Storybook docs page the panel renders in place, inside its example box, and leaves the page scroll alone.
` } } },
}

export const RightDrawer = {
  name: 'Right drawer',
  render: () => ({
    components: { DsSidePanel, DsListItem },
    setup: () => ({ open: ref(true) }),
    template: `
      <div style="min-height:100vh;background:var(--ds-palette-neutral-100);padding:24px">
        <q-btn unelevated no-caps color="primary" label="Open panel" @click="open = true" />
        <ds-side-panel v-model="open" title="Order summary">
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">
            <ds-list-item title="Hampton Inn Boston-Logan" subtitle="3-star hotel" icon="hotel" chevron clickable />
            <ds-list-item title="The Concord Hotel" subtitle="4-star hotel" icon="hotel" chevron clickable />
          </div>
        </ds-side-panel>
      </div>`,
  }),
}

export const WithFooter = {
  name: 'With footer',
  render: () => ({
    components: { DsSidePanel },
    setup: () => ({ open: ref(true) }),
    template: `
      <div style="min-height:100vh;background:var(--ds-palette-neutral-100);padding:24px">
        <q-btn unelevated no-caps color="primary" label="Open panel" @click="open = true" />
        <ds-side-panel v-model="open" title="Edit profile">
          <p style="color:var(--ds-color-text-subtle)">Body content scrolls; the footer stays pinned.</p>
          <template #footer>
            <q-btn unelevated no-caps class="ds-btn--secondary" label="Cancel" style="border-radius:var(--ds-radius-pill);padding:0 18px;margin-right:10px" @click="open = false" />
            <q-btn unelevated no-caps color="primary" label="Save" style="border-radius:var(--ds-radius-pill);padding:0 22px" @click="open = false" />
          </template>
        </ds-side-panel>
      </div>`,
  }),
}

export const CenterSheet = {
  name: 'Center sheet',
  render: () => ({
    components: { DsSidePanel },
    setup: () => ({ open: ref(true) }),
    template: `
      <div style="min-height:100vh;background:var(--ds-palette-neutral-100);padding:24px">
        <q-btn unelevated no-caps color="primary" label="Open sheet" @click="open = true" />
        <ds-side-panel v-model="open" side="center" title="Basic information" width="640px">
          <p style="color:var(--ds-color-text-subtle)">A full-height centered sheet, used for focused edit forms.</p>
        </ds-side-panel>
      </div>`,
  }),
}
