// INPUTS / Checkbox Tree — two-level tree; parent selects all children.
import { ref } from 'vue'
import DsCheckboxTree from '../../components/DsCheckboxTree.vue'

const brands = [
  { name: 'Choice Hotels', children: ['Cambria', 'Comfort', 'Quality Inn', 'Rodeway Inn'] },
  { name: 'Hilton Honors', children: ['Hampton', 'DoubleTree', 'Embassy Suites', 'Hilton Garden Inn'] },
  { name: 'Hyatt', children: ['Hyatt Place', 'Hyatt House', 'Grand Hyatt', 'Park Hyatt'] },
  { name: 'IHG Hotels & Resorts', children: ['Holiday Inn', 'Crowne Plaza', 'Staybridge Suites', 'Candlewood Suites'] },
]

export default {
  id: 'eventpipe-admin-components-forms-checkbox-tree', title: 'Design System/Components/Forms/Checkbox Tree',
  component: DsCheckboxTree,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A checkbox tree is a two-level list of checkboxes, and ticking a parent ticks every child under it. The example on this page is four hotel brand families, with the first one open.

## Design
The parent's box can look three ways: empty when none of its children are ticked, checked when all of them are, and dashed when it's only some. If you click a parent that's showing a dash the rest get ticked, and if you click one that's already full its children are cleared.

There's a chevron on the right of any parent that has children, and it opens and closes the list underneath. Its button is labeled "Expand" or "Collapse" depending on which way it will go, and \`default-expanded\` names the parents that start out open.

What \`v-model\` holds is the names of the ticked children and nothing more. A parent isn't stored, because its state is worked out from the children each time.

## Implementation
The component is \`DsCheckboxTree.vue\`. \`nodes\` is an array of objects, each one a \`name\` and a \`children\` list of strings. If a node has no children it acts as a single checkbox, and then it's the node's own name that goes into \`v-model\`.

\`\`\`html
<ds-checkbox-tree v-model="selected" :nodes="brands" :default-expanded="['Choice Hotels']" />
\`\`\`

In the admin Storybook it's only mounted on this page.
` } } },
}

export const Brands = {
  render: () => ({
    components: { DsCheckboxTree },
    setup: () => ({ v: ref(['Cambria', 'Comfort']), brands }),
    template: `<div style="max-width:420px"><ds-checkbox-tree v-model="v" :nodes="brands" :default-expanded="['Choice Hotels']" /></div>`,
  }),
}
