/** NAVIGATION / Breadcrumbs → Quasar: QBreadcrumbs + QBreadcrumbsEl (native) */
export default {
  title: 'User Journey/02 · Browse Hotels/Parts/Top Bar/Breadcrumbs',
  id: 'presto-booking-browse-hotels-components-top-bar-breadcrumbs',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Breadcrumbs sit in the top bar of the Browse Hotels step. A guest who has gone from a city to a hotel to a room can see that path, and click any level to go back up it.

## Design
There's nothing custom here. It's Quasar's **QBreadcrumbs** and **QBreadcrumbsEl**, with the active color set to primary. In the example the first three levels carry an icon (home, place, hotel) and the level you're on is plain text.

## Rules
- Use it once the guest is more than two levels down: Home, New York, The Grand Plaza, Deluxe King.
- With two levels or fewer, leave it out.

## Implementation
\`Breadcrumbs → QBreadcrumbs + QBreadcrumbsEl\` (native).
` } } },
}
export const Basic = {
  render: () => ({ template: `
    <q-breadcrumbs active-color="primary">
      <q-breadcrumbs-el label="Home" icon="home" />
      <q-breadcrumbs-el label="New York" icon="place" />
      <q-breadcrumbs-el label="The Grand Plaza" icon="hotel" />
      <q-breadcrumbs-el label="Deluxe King" />
    </q-breadcrumbs>` }),
}
