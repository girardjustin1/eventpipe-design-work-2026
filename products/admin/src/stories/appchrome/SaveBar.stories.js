/** APP CHROME / Save Bar → DsSaveBar.vue (sticky Discard/Save footer). */
import DsSaveBar from '../../components/DsSaveBar.vue'

export default {
  id: 'eventpipe-admin-app-chrome-save-bar', title: 'Design System/App Chrome/Save Bar',
  component: DsSaveBar,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The save bar is built to be the footer of an editing screen such as Edit Event or Edit Refund Policy. It tells staff there are unsaved changes and puts **Discard** and **Save** beside the message.

## Design
The bar is sticky, and it holds to the bottom edge of the area it sits in. The message is on the left in bold. The buttons are on the right, Discard outlined and Save filled.

It's 60 px tall, with a top border and a faint shadow thrown upward.

The bar doesn't watch the form. The page decides when to mount it, and what \`save\` and \`discard\` do.

## Implementation
\`DsSaveBar.vue\`. Props: \`message\` (default "Unsaved changes"), \`save-label\` (default "Save"), \`discard-label\` (default "Discard"), \`saving\`, which puts Save into its loading state, and \`disabled\`, which disables Save. It emits \`save\` and \`discard\`. Both buttons are Quasar's QBtn.

In this Storybook the bar is mounted on this page only.
` } } },
  argTypes: { message: { control: 'text' }, saving: { control: 'boolean' }, disabled: { control: 'boolean' } },
  args: { message: 'Unsaved changes', saveLabel: 'Update Event', discardLabel: 'Discard Changes' },
}

export const Default = { render: (args) => ({ components: { DsSaveBar }, setup: () => ({ args }), template: `<ds-save-bar v-bind="args" />` }) }

export const InContext = {
  render: () => ({
    components: { DsSaveBar },
    template: `
      <div style="border:1px solid var(--ds-color-border); border-radius:var(--ds-radius-lg); overflow:hidden; max-width:640px;">
        <div style="padding:28px; height:220px; color:var(--ds-color-text-subtle);">Form content being edited…</div>
        <ds-save-bar message="Unsaved changes" save-label="Update Event" discard-label="Discard Changes" />
      </div>`,
  }),
}
