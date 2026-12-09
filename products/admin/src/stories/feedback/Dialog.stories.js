/** FEEDBACK / Dialog → Quasar: QDialog, styled with the DS dialog + button pair */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-actions-dialog', title: 'Design System/Components/Actions/Dialog',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A dialog stops staff for one decision before anything else can happen. There are two examples on this page, one for leaving a screen with unsaved changes and one for canceling a reservation.

## Design
The buttons used to be pills. They have Button's 4 px corners now, and the comment in \`app.scss\` says why: so the dialog's actions read as the same component.

The rest isn't custom. It's Quasar's **QDialog** with one class on the card inside it. That class is \`.ds-dialog\`, and it sets the card to at most 460 px wide with 32 px of padding. Inside there's a bold title, body text in the subtle text color and a row for the two actions, which split it evenly.

Each action is a button with \`.ds-dialog__btn\` and a color treatment on it. The lower-emphasis choice gets \`.ds-btn--secondary\`, which is gray, and the confirming one gets \`.ds-btn--primary\` (brand) or \`.ds-btn--danger\` (red).

## Rules
- A dialog is for one decision: a title, a sentence and two buttons, with nothing to fill in. A task with its own content, such as a form, details or a map, is a **Modal**.
- Feedback that doesn't block isn't a dialog. Use a **Toast**.
- If it has a lot of content or its own navigation, make it a page.

## Implementation
\`Dialog → QDialog\`. The cancel example also sets \`persistent\`, so a click outside the card doesn't close it. There's a wrapper too: \`DsConfirmDialog.vue\` puts this markup around a single confirm-or-cancel decision, so the caller only supplies the wording.

\`\`\`html
<q-card class="ds-dialog">
  <h2 class="ds-dialog__title">You have unsaved changes.</h2>
  <p class="ds-dialog__body">Are you sure you want to leave and discard your changes?</p>
  <div class="ds-dialog__actions">
    <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--secondary" label="Discard Changes" v-close-popup />
    <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--primary"   label="Save Changes" v-close-popup />
  </div>
</q-card>
\`\`\`
` } } },
}

/** Standard confirm: a secondary and a primary button side by side. */
export const UnsavedChanges = {
  name: 'Unsaved changes',
  render: () => ({ setup: () => ({ open: ref(false) }), template: `
    <div>
      <q-btn unelevated no-caps color="primary" label="Open dialog" @click="open = true" />
      <q-dialog v-model="open">
        <q-card class="ds-dialog">
          <h2 class="ds-dialog__title">You have unsaved changes.</h2>
          <p class="ds-dialog__body">Are you sure you want to leave this screen and discard your changes?</p>
          <div class="ds-dialog__actions">
            <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--secondary" label="Discard Changes" v-close-popup />
            <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--primary" label="Save Changes" v-close-popup />
          </div>
        </q-card>
      </q-dialog>
    </div>` }),
}

/** Destructive confirm: secondary beside the red danger button. */
export const CancelReservation = {
  name: 'Cancel reservation',
  render: () => ({ setup: () => ({ open: ref(false) }), template: `
    <div>
      <q-btn unelevated no-caps class="ds-btn--danger" style="border-radius:var(--ds-radius-pill);padding:0 18px" label="Cancel reservation" @click="open = true" />
      <q-dialog v-model="open" persistent>
        <q-card class="ds-dialog">
          <h2 class="ds-dialog__title">Cancel reservation?</h2>
          <p class="ds-dialog__body">Are you sure you want to cancel this reservation? This non-refundable booking <strong>cannot be undone</strong>.</p>
          <div class="ds-dialog__actions">
            <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--secondary" label="Keep reservation" v-close-popup />
            <q-btn unelevated no-caps class="ds-dialog__btn ds-btn--danger" label="Cancel reservation" v-close-popup />
          </div>
        </q-card>
      </q-dialog>
    </div>` }),
}
