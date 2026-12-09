/** DATA DISPLAY / Badge → Quasar: QBadge (native) */
export default {
  id: 'eventpipe-admin-components-feedback-status-badge', title: 'Design System/Components/Feedback & Status/Badge',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A badge is the small count or status label you see stuck onto something else, an icon button or a tab or a page title.

## Design
It's Quasar's **QBadge** with no wrapper, and the **Variants** example runs through the four forms that are on this page.

There's a plain text label and a second one in the \`positive\` color. There's an empty \`rounded\` badge in the \`warning\` color, and there's a \`floating\` count that hangs off the corner of a round button.

## Rules
- Use a badge for an unread count, a status, or a "new" marker on an icon or tab.
- Removable user input is a **Chip**.

## Implementation
The mapping is \`Badge → QBadge\` with no wrapper. If you want to see it used, \`DsPageHeader\` has a \`badge\` prop, and what that does is put a rounded QBadge next to the page title.
` } } },
}
export const Basic = {
  render: () => ({ template: `<q-badge color="primary">New</q-badge>` }),
}
export const Variants = {
  render: () => ({ template: `
    <div class="q-gutter-md row items-center">
      <q-badge color="primary">Label</q-badge>
      <q-badge color="positive">Active</q-badge>
      <q-badge color="warning" rounded />
      <q-btn color="primary" icon="notifications" round>
        <q-badge color="negative" floating>4</q-badge>
      </q-btn>
    </div>` }),
}
