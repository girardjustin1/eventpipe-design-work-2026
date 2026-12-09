/** LAYOUT / Section Header → custom DsSectionHeader (no Quasar equivalent) */
import DsSectionHeader from '../../components/DsSectionHeader.vue'
export default {
  id: 'eventpipe-admin-components-layout-structure-section-header', title: 'Design System/Components/Layout & Structure/Section Header',
  component: DsSectionHeader,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Section Header is the title row a section opens with: a title, a subtitle if there is one, and room on the right for actions.

## Design
Quasar has nothing for this, so it's a custom component. It comes in a few looks, and \`variant\` picks one.

If you don't set it you get \`default\`, a \`text-h6\` title over a gray subtitle. \`section\` is the blue one, with a hairline running off to the right of the title and any actions after the line. \`subsection\` is smaller and bold, in the text color, with no line, and it's for nested groups like "Refund Policies".

\`accent\` is in the code too, and this page doesn't show it. It's the blue title without the line.

## Rules
- Put it at the top of a page section, a group of cards or a settings block.

## Implementation
\`Section Header → custom (DsSectionHeader.vue)\`. There are three props, \`title\` (which is required), \`subtitle\` and \`variant\`, and one slot, \`actions\`.
` } } },
  argTypes: { title: { control: 'text' }, subtitle: { control: 'text' } },
  args: { title: 'Reservations', subtitle: 'Today · 24 bookings' },
}
export const Basic = {
  render: (args) => ({ components: { DsSectionHeader }, setup: () => ({ args }), template: `
    <div style="max-width:560px">
      <ds-section-header :title="args.title" :subtitle="args.subtitle">
        <template #actions>
          <q-btn outline color="primary" label="Export" class="q-mr-sm" />
          <q-btn color="primary" icon="add" label="New" />
        </template>
      </ds-section-header>
      <div class="bg-grey-2 q-pa-md rounded-borders text-grey-7">Section content…</div>
    </div>` }),
}

/** EventPipe blue section header with a rule extending right (Edit Event / Edit
 *  Refund Policy). Use `variant="section"`. */
export const Section = {
  render: () => ({ components: { DsSectionHeader }, template: `
    <div style="max-width:720px">
      <ds-section-header title="Event Details" variant="section" />
      <div class="q-mb-lg text-grey-7">Fields…</div>
      <ds-section-header title="Select Reservations to Move" variant="section">
        <template #actions><q-btn dense flat color="primary" label="Select all" /></template>
      </ds-section-header>
    </div>` }),
}

/** Black subsection header (no rule) for nested groups like "Refund Policies". */
export const Subsection = {
  render: () => ({ components: { DsSectionHeader }, template: `
    <div style="max-width:720px">
      <ds-section-header title="Refund Policies" variant="subsection" />
      <div class="text-grey-7">Nested settings…</div>
    </div>` }),
}
