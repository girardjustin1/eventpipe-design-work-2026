// FEEDBACK / Toast: Quasar's Notify plugin styled to the DS. Color variants map
// to Quasar's semantic types (positive/negative/warning/info) but use our
// palette + radius via the `.ds-toast` classes in src/css/app.scss.
// This page replaced the separate Snackbar page, which documented the same plugin.
import { useQuasar } from 'quasar'

export default {
  title: 'Design System/Components/Feedback & Status/Toast',
  id: 'presto-booking-components-feedback-status-toast',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A toast is the short message the guest gets after an action, the kind that says saved, removed or failed, and then it leaves without anyone dismissing it. It doesn't block the page.

## Design
There's no toast component, in the design system or in Quasar. It's Quasar's **Notify** plugin, called from script rather than placed in a template, and a set of \`.ds-toast\` classes in \`app.scss\` gives it the design system's colors. The **Added To Cart** confirmation is a different thing, with its own component and its own page under App Chrome.

Those classes follow the same color convention as Alert. A status variant gets a soft \`background.*\` surface, a border in the \`background.*-bold\` step of the same hue, and the \`text.*\` accent color on its icon and message. Default is the plain surface, border and text color.

| Variant | Class | Use |
| --- | --- | --- |
| Default | \`ds-toast--default\` | Neutral status (plain surface) |
| Success | \`ds-toast--success\` | Completed action (green) |
| Info | \`ds-toast--info\` | Informational (blue) |
| Warning | \`ds-toast--warning\` | Caution (yellow) |
| Error | \`ds-toast--error\` | Failure (red) |

Every variant also takes the base \`.ds-toast\` class, which sets the 4 px corners, the 1 px border, the weight of 600 and the \`--ds-shadow-3\` shadow. Quasar makes notification text white by default, so the classes force the accent color onto the message, the caption and the icon. The base class doesn't set a position, because Quasar's leave transition sets one and an override breaks the exit animation.

In **With Action** the Undo button is \`primary\`. A light toast needs dark or brand text on its action, not white.

## Rules
- Say one short thing about what happened: "Saved", "Item deleted".
- Use **Error** for a failure, and keep it up longer, on a longer \`timeout\` or none at all.
- A destructive action that can be reversed gets an **Undo** in the toast, which takes the place of a confirm dialog.
- One toast per outcome, so duplicates aren't stacked.
- Anything that has to be read doesn't go only in a toast, because it dismisses itself.
- A validation error that belongs to a field goes inline at the field.

## Options
These are options passed to the \`$q.notify()\` call, so they aren't props in the strict sense.

| Option | Notes |
| --- | --- |
| \`classes\` | \`ds-toast ds-toast--<variant>\` for the design system's look |
| \`message\` / \`caption\` | Message and secondary line |
| \`icon\` | Material icon name shown before the message |
| \`position\` | \`top\`, \`bottom\`, \`top-right\`, … |
| \`timeout\` | ms; \`0\` keeps it up until dismissed |
| \`actions\` | Buttons, e.g. an Undo handler or \`{ icon: 'close' }\` |
| \`progress\` | Shows a timeout progress bar |
| \`spinner\` | Shows a spinner for work still in progress |

## Implementation
The Notify plugin has to be registered when the app is created, and in this Storybook that's done in \`.storybook/preview.js\`. The confirm step on Checkout calls it, and the guest gets a message at the bottom of the screen for three seconds. That call uses Quasar's dark \`grey-9\` color, not the \`.ds-toast\` classes.

\`\`\`js
import { Quasar, Notify } from 'quasar'
app.use(Quasar, { plugins: { Notify } })
\`\`\`

\`\`\`js
import { useQuasar } from 'quasar'
const $q = useQuasar()
$q.notify({
  message: 'Saved successfully.',
  icon: 'check_circle',
  classes: 'ds-toast ds-toast--success', // DS look
  position: 'bottom',
  timeout: 2600,
})
\`\`\`
` } } },
}

const VARIANTS = [
  { key: 'default', label: 'Default', icon: 'notifications', message: 'Here’s a quick update.' },
  { key: 'success', label: 'Success', icon: 'check_circle', message: 'Your changes were saved.' },
  { key: 'info', label: 'Info', icon: 'info', message: 'New rates are available for your dates.' },
  { key: 'warning', label: 'Warning', icon: 'warning', message: 'Double-check your details before continuing.' },
  { key: 'error', label: 'Error', icon: 'error', message: 'Something went wrong. Try again.' },
]

const fire = ($q, v) => $q.notify({
  message: v.message,
  icon: v.icon,
  classes: `ds-toast ds-toast--${v.key}`,
  position: 'bottom',
  timeout: 2600,
})

/** All five color variants. Click a button to fire its toast. */
export const Variants = {
  render: () => ({
    setup() {
      const $q = useQuasar()
      return { variants: VARIANTS, show: (v) => fire($q, v) }
    },
    template: `
      <div style="display:flex;flex-wrap:wrap;gap:12px;padding:24px">
        <button v-for="v in variants" :key="v.key" @click="show(v)"
          style="display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border:1px solid var(--ds-color-border-bold);border-radius:var(--ds-radius-pill);background:var(--ds-color-surface);color:var(--ds-color-text);font-weight:600;cursor:pointer">
          <span class="material-icons" style="font-size:20px">{{ v.icon }}</span> {{ v.label }}
        </button>
      </div>`,
  }),
}

/** A default toast with an Undo action and a timeout progress bar. */
export const WithAction = {
  render: () => ({
    setup() {
      const $q = useQuasar()
      // Bottom, 4s, progress bar + an Undo action. Undo uses a visible accent
      // color (the light DS toast needs dark/brand text, not white).
      const remove = () => $q.notify({
        message: 'Hotel removed from your saves.',
        icon: 'delete',
        classes: 'ds-toast ds-toast--default',
        position: 'bottom',
        timeout: 4000,
        progress: true,
        actions: [{ label: 'Undo', color: 'primary', handler: () => {} }],
      })
      return { remove }
    },
    template: `<div style="padding:24px"><q-btn unelevated no-caps color="primary" label="Remove (with Undo)" @click="remove" /></div>`,
  }),
}

/** Work still in progress: a spinner, no timeout, and a close button to dismiss it. */
export const Ongoing = {
  render: () => ({
    setup() {
      const $q = useQuasar()
      const start = () => $q.notify({
        message: 'Uploading 3 files…',
        spinner: true,
        classes: 'ds-toast ds-toast--default',
        position: 'bottom',
        timeout: 0,
        actions: [{ icon: 'close', round: true, color: 'primary', 'aria-label': 'Dismiss', handler: () => {} }],
      })
      return { start }
    },
    template: `<div style="padding:24px"><q-btn unelevated no-caps color="primary" label="Start upload" @click="start" /></div>`,
  }),
}
