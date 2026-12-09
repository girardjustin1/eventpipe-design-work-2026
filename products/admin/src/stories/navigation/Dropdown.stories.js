/** BASE COMPONENTS / Dropdown → QBtnDropdown + QMenu (action/menu dropdown). */
export default {
  id: 'eventpipe-admin-components-actions-dropdown', title: 'Design System/Components/Actions/Dropdown',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A dropdown is a button that opens a list of actions. There are three examples on this page: a plain one (Actions), a split one (Update Event) and an icon with a menu on it.

## Design
None of it is custom. The first two are Quasar's **QBtnDropdown** with a **QList** inside, and the split one keeps a main action on the button and puts the alternates behind the arrow. In the plain example the destructive item is last, under a separator and in the negative color.

## Rules
- A dropdown is for actions. Picking a value in a form is a **Select**, which is a form field.

## Implementation
\`Dropdown → QBtnDropdown\`, and \`split\` is the prop that makes the split form. The third example isn't a QBtnDropdown at all, it's a flat round \`QBtn\` with a \`QMenu\` inside it. For the actions on a table row there's also a component of its own, **Action Menu**.
` } } },
}

export const Menu = {
  render: () => ({ template: `
    <q-btn-dropdown color="primary" no-caps label="Actions">
      <q-list>
        <q-item clickable v-close-popup><q-item-section avatar><q-icon name="edit" /></q-item-section><q-item-section>Edit</q-item-section></q-item>
        <q-item clickable v-close-popup><q-item-section avatar><q-icon name="content_copy" /></q-item-section><q-item-section>Duplicate</q-item-section></q-item>
        <q-separator />
        <q-item clickable v-close-popup class="text-negative"><q-item-section avatar><q-icon name="delete" color="negative" /></q-item-section><q-item-section>Delete</q-item-section></q-item>
      </q-list>
    </q-btn-dropdown>` }),
}

export const SplitButton = {
  parameters: { docs: { description: { story: 'A main action on the button, with its alternates behind the arrow.' } } },
  render: () => ({ template: `
    <q-btn-dropdown split color="primary" no-caps label="Update Event">
      <q-list>
        <q-item clickable v-close-popup><q-item-section>Update &amp; notify hotel</q-item-section></q-item>
        <q-item clickable v-close-popup><q-item-section>Update &amp; close</q-item-section></q-item>
        <q-item clickable v-close-popup><q-item-section>Save as draft</q-item-section></q-item>
      </q-list>
    </q-btn-dropdown>` }),
}

export const ContextMenu = {
  parameters: { docs: { description: { story: 'An icon-only trigger that opens a QMenu.' } } },
  render: () => ({ template: `
    <q-btn flat round dense icon="more_horiz">
      <q-menu anchor="bottom right" self="top right">
        <q-list style="min-width:160px">
          <q-item clickable v-close-popup><q-item-section>View</q-item-section></q-item>
          <q-item clickable v-close-popup><q-item-section>Edit</q-item-section></q-item>
          <q-item clickable v-close-popup class="text-negative"><q-item-section>Delete</q-item-section></q-item>
        </q-list>
      </q-menu>
    </q-btn>` }),
}
