/** COMPONENTS / Layout & Structure / Stat → DsStat.vue (KPI metric). */
import DsStat from '../../components/DsStat.vue'

export default {
  id: 'eventpipe-admin-components-layout-structure-stat', title: 'Design System/Components/Layout & Structure/Stat',
  component: DsStat,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Stat is one metric. A big value, and a smaller muted label under it.

## Design
It is built for the metric cells on an Events card. One Stat is one number, so a stat block is several of them in a grid, and **Grid** shows six at three to a row.

The grid isn't part of the component. Stat is two lines of text and an \`align\` prop, and the example does its layout in plain CSS.

\`DsMetricCard\` is made from it: a DsCard with a DsStat inside.

## Implementation
\`DsStat.vue\`. Three props: \`value\`, which can be a string or a number, \`label\`, and \`align\`, which is \`left\` unless you say \`center\` or \`right\`.
` } } },
  args: { value: '846', label: 'Nights Booked' },
}

export const Default = { render: (args) => ({ components: { DsStat }, setup: () => ({ args }), template: `<ds-stat v-bind="args" />` }) }

export const Grid = {
  render: () => ({
    components: { DsStat },
    template: `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:20px 32px; max-width:560px;">
        <ds-stat value="0" label="Available on Peak" /><ds-stat value="370" label="Total Reservations" /><ds-stat value="2" label="Unconf. Reservations" />
        <ds-stat value="846" label="Nights Booked" /><ds-stat value="64" label="Total Group Blocks" /><ds-stat value="21" label="Pending Changes/Cxls" />
      </div>`,
  }),
}
