// FEEDBACK / Notification — DsNotification.vue. A rich notification "card"
// (featured icon + title + description + actions + close).
// Use inline for stacked notification lists / in-page callouts, or as the content
// of a floating toast. For brief imperative confirmations, see Toast (Quasar Notify).
import { ref } from 'vue'
import DsNotification from '../../components/DsNotification.vue'

export default {
  id: 'eventpipe-admin-components-feedback-status-notification', title: 'Design System/Components/Feedback & Status/Notification',
  component: DsNotification,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'info', 'warning', 'error'] },
    title: { control: 'text' },
    description: { control: 'text' },
    icon: { control: 'text' },
    featuredIcon: { control: 'boolean' },
    closable: { control: 'boolean' },
    flat: { control: 'boolean' },
  },
  args: {
    variant: 'success',
    title: 'Changes saved',
    description: 'Your booking site customizations are now live for attendees.',
    featuredIcon: true,
    closable: true,
    flat: false,
  },
  parameters: { docs: { description: { component: `
## Overview
A notification is the card you reach for when a one-line [Toast](?path=/docs/eventpipe-admin-components-feedback-status-toast--docs) isn't enough. You get a featured icon, a title, a description, a row of actions if you want one, and a close button.

## Design
The card itself doesn't change color with the variant. It stays the plain surface with a border and the card shadow, and the title stays in the default text color.

Where the variant shows up is the featured icon, which is a 40 px circle in the variant's soft background with the icon in its text color. Those are the same \`background.*\` and \`text.*\` token families that Alert and Toast use.

There are five variants, which are \`default\`, \`success\`, \`info\`, \`warning\` and \`error\`. Default gets a gray circle. Each variant has its own icon, and you can swap it with the \`icon\` prop.

There's a \`flat\` prop that drops the shadow, and it's there for a card that sits inside a surface that already has a border.

You can use the card inline in a page, or floating. **As Toast** floats a stack of them at the bottom right, and each one closes after six seconds unless you close it first. Quasar's Notify only renders text or HTML, so the example teleports the component to the page body itself.

## Rules
| Need | Use |
| --- | --- |
| One line that goes away without being dismissed | **Toast** (Quasar Notify) |
| Title, description and actions | **Notification** |
| Page-level message that stays until someone deals with it | **Banner** |

## Implementation
The file is \`DsNotification.vue\`. The props are \`variant\`, \`title\`, \`description\`, \`icon\`, \`featuredIcon\`, \`closable\` and \`flat\`.

Actions go in the \`actions\` slot. The close button only emits \`close\`, so it's the parent that takes the card away. The card comes out as a \`role="status"\` region, and it's between 320 and 440 px wide.

\`\`\`vue
<ds-notification
  variant="success"
  title="Changes saved"
  description="Your booking site customizations were saved."
  @close="dismiss"
>
  <template #actions>
    <q-btn flat no-caps dense color="primary" label="View site" />
    <q-btn flat no-caps dense color="grey-7" label="Dismiss" @click="dismiss" />
  </template>
</ds-notification>
\`\`\`
` } } },
}

/** Interactive. Drive it from the Controls panel. */
export const Playground = {
  render: (args) => ({
    components: { DsNotification },
    setup: () => ({ args }),
    template: `
      <div style="padding:24px; max-width:480px;">
        <ds-notification v-bind="args">
          <template #actions>
            <q-btn flat no-caps dense color="primary" label="View site" />
            <q-btn flat no-caps dense color="grey-7" label="Dismiss" />
          </template>
        </ds-notification>
      </div>`,
  }),
}

/** All five color variants, stacked. */
export const Variants = {
  render: () => ({
    components: { DsNotification },
    setup: () => ({
      items: [
        { variant: 'default', title: 'Heads up', description: 'Here’s a quick update about your event.' },
        { variant: 'success', title: 'Changes saved', description: 'Your customizations are now live for attendees.' },
        { variant: 'info', title: 'New rates available', description: 'Fresh room rates were found for your dates.' },
        { variant: 'warning', title: 'Double-check your details', description: 'Some fields look incomplete before publishing.' },
        { variant: 'error', title: 'Couldn’t save changes', description: 'Something went wrong. Please try again.' },
      ],
    }),
    template: `
      <div style="display:flex; flex-direction:column; gap:16px; padding:24px; max-width:480px;">
        <ds-notification v-for="i in items" :key="i.variant" v-bind="i" />
      </div>`,
  }),
}

/** With a row of actions under the description. */
export const WithActions = {
  render: () => ({
    components: { DsNotification },
    template: `
      <div style="padding:24px; max-width:480px;">
        <ds-notification variant="default" icon="delete_outline"
          title="Display Image 2 deleted"
          description="“landing-display-2.png” and its redirect URL were removed from your booking site.">
          <template #actions>
            <q-btn flat no-caps dense color="primary" label="Undo" />
            <q-btn flat no-caps dense color="grey-7" label="Dismiss" />
          </template>
        </ds-notification>
      </div>`,
  }),
}

/** Three pared-back cards: a title with no featured icon, a description with no title, and a flat card with no close button. */
export const Minimal = {
  render: () => ({
    components: { DsNotification },
    template: `
      <div style="display:flex; flex-direction:column; gap:16px; padding:24px; max-width:480px;">
        <ds-notification variant="success" title="Saved" :featured-icon="false" description="" />
        <ds-notification variant="info" title="" description="For reference, rates refresh every hour." />
        <ds-notification variant="default" title="Flat, embedded style" description="No shadow, for placing inside an already-bordered surface." flat :closable="false" />
      </div>`,
  }),
}

/** As a floating toast. The DsNotification card is rendered in a fixed bottom-right
 *  stack, and each one closes after a timeout. Quasar Notify only renders text or
 *  HTML, so the example teleports the component to the page body itself. */
export const AsToast = {
  render: () => ({
    components: { DsNotification },
    setup() {
      const toasts = ref([])
      let seq = 0
      const dismiss = (id) => { toasts.value = toasts.value.filter((t) => t.id !== id) }
      const fire = (opts) => {
        const id = ++seq
        toasts.value.push({ id, ...opts })
        setTimeout(() => dismiss(id), opts.timeout || 6000)
      }
      const fireDelete = () => fire({
        variant: 'default', icon: 'delete_outline', title: 'Display Image 2 deleted',
        description: '“landing-display-2.png” and its redirect URL were removed.', undo: true,
      })
      return { toasts, dismiss, fire, fireDelete }
    },
    template: `
      <div style="padding:24px; display:flex; gap:12px; flex-wrap:wrap;">
        <q-btn unelevated no-caps color="primary" label="Success toast"
          @click="fire({ variant:'success', title:'Changes saved', description:'Your customizations are now live.' })" />
        <q-btn unelevated no-caps color="primary" label="Info toast"
          @click="fire({ variant:'info', title:'New rates available', description:'Fresh room rates were found for your dates.' })" />
        <q-btn outline no-caps color="negative" label="Delete toast (with Undo)" @click="fireDelete" />

        <teleport to="body">
          <div style="position:fixed; right:24px; bottom:24px; z-index:9999; display:flex; flex-direction:column; gap:12px;">
            <ds-notification v-for="t in toasts" :key="t.id"
              :variant="t.variant" :icon="t.icon" :title="t.title" :description="t.description"
              @close="dismiss(t.id)">
              <template v-if="t.undo" #actions>
                <q-btn flat no-caps dense color="primary" label="Undo" @click="dismiss(t.id)" />
              </template>
            </ds-notification>
          </div>
        </teleport>
      </div>`,
  }),
}
