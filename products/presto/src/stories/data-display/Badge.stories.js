/** DATA DISPLAY / Badge → Quasar: QBadge (native) */
export default {
  title: 'Design System/Components/Feedback & Status/Badge',
  id: 'presto-booking-components-feedback-status-badge',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A badge is the small count or status label you see stuck onto something else, an icon button or a tab.

## Design
It's Quasar's **QBadge** with no wrapper, and the **Variants** example runs through the four forms that are on this page.

There's a plain text label and a second one in the \`positive\` color. There's an empty \`rounded\` badge in the \`warning\` color, and there's a \`floating\` count that hangs off the corner of a round button with a bell icon on it.

## Rules
- Use a badge for an unread count, a status, or a "new" marker on an icon or tab.
- Removable user input is a **Chip**.

## Implementation
The mapping is \`Badge → QBadge\` with no wrapper. If a prop works on QBadge it works here, and \`color\`, \`rounded\` and \`floating\` are the three the examples use.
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
