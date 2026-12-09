/** PATTERNS / Empty States → custom DsEmptyState (composition) */
import DsEmptyState from '../../components/DsEmptyState.vue'
export default {
  id: 'eventpipe-admin-components-feedback-status-empty-states', title: 'Design System/Components/Feedback & Status/Empty States',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
When a screen has nothing to show, this is what goes there. That covers a list with no data in it yet and a search that came back empty.

## Design
It's a small component called \`DsEmptyState\`. You get an icon, a headline and a description if you want one, all centered, and then a slot underneath where the next action goes. Quasar has nothing like it, and the component file says so.

The three examples here are staff cases: an account with no payouts yet, a reservations list where nothing matches the filters, and a room block with no rooms left for the dates. More admin cases are on the Payments screens, such as "No invoices yet" and "No matching disputes".

## Rules
- Say why the screen is empty.
- Put the next action in the \`action\` slot.

## Implementation
The file is \`DsEmptyState.vue\`, and the props are \`icon\` (\`inbox\` unless you change it), \`title\` ("Nothing here yet" unless you change it) and \`description\`. In this Storybook it's on seven of the Payments screens and on the Staff Sign-in security page.
` } } },
}
export const NoTrips = {
  name: 'No Payouts Yet',
  render: () => ({ components: { DsEmptyState }, template: `
    <ds-empty-state icon="account_balance" title="No payouts yet"
      description="Payouts are listed here once card payments for your events settle. Add a bank account so the first one has somewhere to go.">
      <template #action><q-btn color="primary" icon="add" label="Add bank account" /></template>
    </ds-empty-state>` }),
}
export const NoResults = {
  render: () => ({ components: { DsEmptyState }, template: `
    <ds-empty-state icon="search_off" title="No reservations match your filters"
      description="Nothing in 2026 - Mid-Atlantic Lacrosse Classic matches this hotel, status and check-in date. Remove a filter or clear them all.">
      <template #action><q-btn flat color="primary" label="Clear filters" /></template>
    </ds-empty-state>` }),
}
export const SoldOut = {
  name: 'Block at Capacity',
  render: () => ({ components: { DsEmptyState }, template: `
    <ds-empty-state icon="event_busy" title="No rooms left in this block"
      description="Sheraton Columbia Town Center is at capacity for Jul 23–26. Move these reservations to another hotel in the event, or ask the hotel to add rooms to the block.">
      <template #action><q-btn color="primary" label="Choose another hotel" /></template>
    </ds-empty-state>` }),
}
