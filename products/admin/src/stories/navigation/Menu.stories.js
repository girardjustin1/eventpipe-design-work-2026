/** NAVIGATION / Menu: Quasar QMenu with QList */
export default {
  id: 'eventpipe-admin-components-actions-menu', title: 'Design System/Components/Actions/Menu',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A menu is a list of actions or options that opens from a trigger and stays anchored to it. There are two examples on this page, one that opens from a Manage booking button and one that opens on right-click.

## Design
It isn't custom. It's Quasar's **QMenu** with a **QList** inside it, written as a child of whatever opens it, and there's no general wrapper for it in the repo.

## Rules
- It's what to reach for when the list is an account menu, a context menu or the actions behind a button like Manage booking.
- The ⋮ overflow button is a separate case, because it already has a component of its own, **Action Menu**, and that one is built on QMenu.
- Navigation that stays on screen isn't a menu, it belongs in the **App Shell** sidebar.
- And a single choice in a form is a **Select**, not this.

## Implementation
\`Menu → QMenu\`, used directly. Add \`context-menu\` and it opens on right-click instead, which is what the second example does.
` } } },
}
export const Basic = {
  render: () => ({ template: `
    <q-btn color="primary" label="Manage booking" icon-right="arrow_drop_down">
      <q-menu>
        <q-list style="min-width:200px">
          <q-item clickable v-close-popup><q-item-section avatar><q-icon name="edit_calendar" /></q-item-section><q-item-section>Change dates</q-item-section></q-item>
          <q-item clickable v-close-popup><q-item-section avatar><q-icon name="share" /></q-item-section><q-item-section>Share reservation</q-item-section></q-item>
          <q-item clickable v-close-popup><q-item-section avatar><q-icon name="receipt_long" /></q-item-section><q-item-section>View receipt</q-item-section></q-item>
          <q-separator />
          <q-item clickable v-close-popup><q-item-section avatar><q-icon name="cancel" color="negative" /></q-item-section><q-item-section class="text-negative">Cancel reservation</q-item-section></q-item>
        </q-list>
      </q-menu>
    </q-btn>` }),
}
export const ContextMenu = {
  render: () => ({ template: `
    <div class="bg-grey-2 flex flex-center rounded-borders" style="height:120px;max-width:320px">
      Right-click here
      <q-menu context-menu>
        <q-list style="min-width:160px">
          <q-item clickable v-close-popup><q-item-section>Refresh</q-item-section></q-item>
          <q-item clickable v-close-popup><q-item-section>Settings</q-item-section></q-item>
        </q-list>
      </q-menu>
    </div>` }),
}
