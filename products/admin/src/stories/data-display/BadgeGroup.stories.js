/** BASE COMPONENTS / Badge Group → a row of QBadges with a leading label. */
export default {
  id: 'eventpipe-admin-components-feedback-status-badge-group', title: 'Design System/Components/Feedback & Status/Badge Group',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A badge group is a few badges that belong together, put in one row. You'd use it for the statuses a request can be in, or for a run of counts next to their labels.

## Design
There's no component file. It's a Quasar \`row\` with **QBadge** elements in it and a gutter between them.

In **Status Set** the badges are \`positive\`, \`warning\`, \`negative\` and \`grey-6\`. The warning one also has \`text-color\` set to \`dark\`, which it needs because \`$warning\` is a yellow. **Counts** is the other example, and there each rounded badge has a plain text label sitting in front of it.

## Rules
- Use it for a status set, a run of counts or category tags shown together.

## Implementation
Since it's plain markup, what you copy is a \`row\` with \`q-gutter-sm\` or \`q-gutter-lg\` on it and the badges inside.
` } } },
}

export const StatusSet = {
  render: () => ({ template: `
    <div class="row items-center q-gutter-sm">
      <q-badge color="positive" rounded class="q-px-sm q-py-xs">Approved by Hotel</q-badge>
      <q-badge color="warning" text-color="dark" rounded class="q-px-sm q-py-xs">Pending</q-badge>
      <q-badge color="negative" rounded class="q-px-sm q-py-xs">Declined</q-badge>
      <q-badge color="grey-6" rounded class="q-px-sm q-py-xs">Draft</q-badge>
    </div>` }),
}

export const Counts = {
  render: () => ({ template: `
    <div class="row items-center q-gutter-lg">
      <div class="row items-center q-gutter-xs">Requests <q-badge color="primary" rounded>12</q-badge></div>
      <div class="row items-center q-gutter-xs">Notes <q-badge color="grey-6" rounded>3</q-badge></div>
      <div class="row items-center q-gutter-xs">Watchers <q-badge color="primary" rounded>2</q-badge></div>
    </div>` }),
}
