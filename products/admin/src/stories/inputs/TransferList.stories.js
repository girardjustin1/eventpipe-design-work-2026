/** INPUTS / Transfer List → custom DsTransferList (no Quasar equivalent) */
import DsTransferList from '../../components/DsTransferList.vue'
export default {
  id: 'eventpipe-admin-components-forms-transfer-list', title: 'Design System/Components/Forms/Transfer List',
  component: DsTransferList,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A transfer list is two lists side by side with a pair of arrow buttons between them. Staff pick from the left one, press the arrow, and the picks land in the right one. The example is room add-ons: Breakfast, Airport transfer, Late checkout, Spa credit and Parking on offer, Extra bed already chosen.

## Design
Quasar doesn't have a transfer list, so this one is custom, \`DsTransferList.vue\`, and it's built out of Quasar parts: two bordered QList panels and two outline QBtn arrows.

Clicking a row selects it and turns it the primary color, and clicking it again lets it go. Several rows can be selected before a move. An arrow stays disabled until something on its side is selected.


## Rules
- Use it to build a subset from a pool, like add-ons chosen against add-ons available.
- If a plain multi-select would do, **Select** with \`multiple\` is lighter.

## Implementation
\`DsTransferList.vue\` takes two props, \`left\` and \`right\`, both arrays. It keeps the two lists in its own state and emits no events, so a parent can't read the result. This page is the only place it's mounted.
` } } },
}

export const RoomAddOns = {
  name: 'Room Add-ons',
  render: () => ({
    components: { DsTransferList },
    template: `<ds-transfer-list :left="['Breakfast','Airport transfer','Late checkout','Spa credit','Parking']" :right="['Extra bed']" />`,
  }),
}
