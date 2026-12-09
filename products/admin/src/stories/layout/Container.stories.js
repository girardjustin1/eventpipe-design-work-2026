/** LAYOUT / Container → custom DsContainer (no Quasar equivalent) */
import DsContainer from '../../components/DsContainer.vue'
export default {
  id: 'eventpipe-admin-components-layout-structure-container', title: 'Design System/Components/Layout & Structure/Container',
  component: DsContainer,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Container is the page-width wrapper. It centers whatever is inside it and stops the content growing past a set width.

## Design
Quasar's own page wrapper, QPage, needs a QLayout around it. \`DsContainer\` exists because it stands alone.

The \`size\` prop picks the max width: \`sm\` is 640 px, \`md\` 960 px, \`lg\` 1280 px, \`xl\` 1536 px, and \`full\` is 100%. The width is set by the prop and doesn't change at breakpoints. Padding comes from the spacing tokens through \`padding\`, and the default is step 4, which is 16 px.

## Rules
- Use it to hold page content to a set width on dashboards and other admin views.

## Implementation
\`Container → custom (DsContainer.vue)\`. Props: \`size\` (default \`md\`) and \`padding\` (default 4). A \`padding\` of 1 to 6 maps to \`--ds-space-N\`, and anything else is passed to CSS as written.
` } } },
  argTypes: { size: { control: 'select', options: ['sm','md','lg','xl','full'] } },
  args: { size: 'md' },
}
export const Basic = {
  render: (args) => ({ components: { DsContainer }, setup: () => ({ args }), template: `
    <ds-container v-bind="args">
      <div class="bg-grey-2 q-pa-md rounded-borders text-center">Centered, max-width = {{ args.size }}</div>
    </ds-container>` }),
}
