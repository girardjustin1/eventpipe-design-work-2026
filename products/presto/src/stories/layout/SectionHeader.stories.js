/** LAYOUT / Section Header → custom DsSectionHeader (no Quasar equivalent) */
import DsSectionHeader from '../../components/DsSectionHeader.vue'
export default {
  title: 'Design System/Components/Layout & Structure/Section Header',
  id: 'presto-booking-components-layout-structure-section-header',
  component: DsSectionHeader,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Section Header is the title row a section opens with: a title, a subtitle if there is one, and room on the right for actions. On Hotel Details the Amenities and Property Policies sections both start with it.

## Design
Quasar has nothing for this, so it's a small custom component. The title borrows Quasar's \`text-h6\` class and the subtitle is \`text-body2\` in gray. Actions go at the right end of the same row, and the row brings its own bottom margin.

## Rules
- Put it at the top of a page section, a group of cards or a settings block.

## Implementation
\`Section Header → custom (DsSectionHeader.vue)\`. Two props, \`title\` (required) and \`subtitle\`, and one slot, \`actions\`.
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
