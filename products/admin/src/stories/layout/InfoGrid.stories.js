/** APPLICATION COMPONENTS / Info Grid → DsInfoGrid.vue (label/value metadata). */
import DsInfoGrid from '../../components/DsInfoGrid.vue'

export default {
  id: 'eventpipe-admin-components-layout-structure-info-grid', title: 'Design System/Components/Layout & Structure/Info Grid',
  component: DsInfoGrid,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Info Grid is where a record's metadata goes, as label and value pairs: who created it, which hotel, which event, the dates. It's the block under the title in a **Page Header**.

## Design
Everything it shows comes in through \`items\`, which is an array of \`{ label, value }\`. The columns sort themselves out. None of them can be narrower than \`minColWidth\` and the grid fits in as many as it can, which is why **Two Column**, a 720 px box with a 330 px minimum, lands on two.

It's a \`dl\` underneath, so each label is a \`dt\` and each value is a \`dd\`. The default layout is \`inline\`: a gray label with the value in bold next to it, kept in line by \`labelWidth\`. Set \`layout="stacked"\` and the label goes above the value and the bold comes off.

## Implementation
\`DsInfoGrid.vue\`. With nothing set, \`minColWidth\` is \`280px\` and \`labelWidth\` is \`130px\`.
` } } },
  args: {
    minColWidth: '320px',
    labelWidth: '120px',
    items: [
      { label: 'Created by:', value: 'Justin Girard' },
      { label: 'Hotel Name:', value: 'Best Western Plus Normandy Inn & Suites' },
      { label: 'Event Name:', value: 'Northwest Super Cup' },
      { label: 'Assigned to:', value: 'Drew Sandoval' },
      { label: 'Pipe ID:', value: 'PIPE-100318' },
      { label: 'Event Start Date:', value: 'Fri, 04/11/2025' },
    ],
  },
}

export const Default = { render: (args) => ({ components: { DsInfoGrid }, setup: () => ({ args }), template: `<ds-info-grid v-bind="args" />` }) }

export const TwoColumn = {
  render: () => ({
    components: { DsInfoGrid },
    setup: () => ({ items: [
      { label: 'Request ID:', value: 'R-00010427' },
      { label: 'Group Block ID:', value: 'GB-NWSC-NORMANDY-01' },
      { label: 'Status:', value: 'Approved by Hotel' },
      { label: 'Watchers:', value: '2 users' },
    ] }),
    template: `<div style="max-width:720px"><ds-info-grid :items="items" min-col-width="330px" label-width="130px" /></div>`,
  }),
}
