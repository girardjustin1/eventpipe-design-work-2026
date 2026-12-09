/** NAVIGATION / Breadcrumbs → Quasar: QBreadcrumbs + QBreadcrumbsEl (native) */
export default {
  id: 'eventpipe-admin-components-navigation-breadcrumbs', title: 'Design System/Components/Navigation/Breadcrumbs',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Breadcrumbs show where a page sits in the admin hierarchy, and each level above it is a way back up. A refund policy, for instance, is five levels down: Harbor Team Travel (HTT), Events, Inventory Testing, Edit Refund Policies, Refund Policy.

## Design
There's no wrapper. It's Quasar's **QBreadcrumbs** and **QBreadcrumbsEl**, and every admin screen in this Storybook that has a trail gives it the same props as the **EventPipe** style example: the primary active color, a small gutter and \`text-body2\`. Most of them also swap the separator for a chevron and gray out the page you're on.

The first example is the look with icons, on three of its four levels.

\`DsPageHeader\` has a \`breadcrumb\` slot, and it puts the trail above the page title.

## Rules
- Use it on a page that sits more than two levels down.
- With two levels or fewer, leave it out.

## Implementation
\`Breadcrumbs → QBreadcrumbs + QBreadcrumbsEl\` (native).
` } } },
}
export const Basic = {
  render: () => ({ template: `
    <q-breadcrumbs active-color="primary">
      <template #separator><q-icon name="chevron_right" size="18px" color="grey-5" /></template>
      <q-breadcrumbs-el label="Home" icon="home" />
      <q-breadcrumbs-el label="New York" icon="place" />
      <q-breadcrumbs-el label="The Grand Plaza" icon="hotel" />
      <q-breadcrumbs-el label="Deluxe King" />
    </q-breadcrumbs>` }),
}

/** The EventPipe style: text only, blue links, a gray current page and chevron separators.
 *  The two bars are an inventory request and a refund policy inside an event. */
export const EventPipe = {
  render: () => ({ template: `
    <div class="column q-gutter-md">
      <q-breadcrumbs active-color="primary" gutter="sm" class="text-body2">
        <template #separator><q-icon name="chevron_right" size="18px" color="grey-5" /></template>
        <q-breadcrumbs-el label="Inventory Requests" />
        <q-breadcrumbs-el label="REQUEST # R-00010427" class="text-grey-6" />
      </q-breadcrumbs>

      <q-breadcrumbs active-color="primary" gutter="sm" class="text-body2">
        <template #separator><q-icon name="chevron_right" size="18px" color="grey-5" /></template>
        <q-breadcrumbs-el label="Harbor Team Travel (HTT)" />
        <q-breadcrumbs-el label="Events" />
        <q-breadcrumbs-el label="Inventory Testing" />
        <q-breadcrumbs-el label="Edit Refund Policies" />
        <q-breadcrumbs-el label="Refund Policy" class="text-grey-6" />
      </q-breadcrumbs>
    </div>` }),
}
