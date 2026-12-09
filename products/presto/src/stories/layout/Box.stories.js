/** LAYOUT / Box → custom DsBox (no Quasar equivalent) */
import DsBox from '../../components/DsBox.vue'
export default {
  title: 'Design System/Components/Layout & Structure/Box',
  id: 'presto-booking-components-layout-structure-box',
  component: DsBox,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Box is as small as a layout piece gets: a \`div\` that takes its padding, corners and shadow from tokens. Quasar has nothing like it, so there's \`DsBox.vue\`.

## Design
\`padding\` is a step on the spacing scale, 1 to 6, \`radius\` is \`sm\`, \`md\`, \`lg\` or \`pill\`, and \`elevation\` is a shadow level from 0 to 4. That's most of it. The **Elevations** example puts the five shadow levels in a row.

All three of the \`sm\`, \`md\` and \`lg\` radius tokens are 4 px in Presto, so only \`pill\` looks any different.

\`bg\` and \`bordered\` don't go near the tokens. \`bg\` sticks one of Quasar's \`bg-*\` color classes on the \`div\`, and \`bordered\` is a 1 px line at 12% black that's typed straight into the component.

## Rules
- Use it for a quick container with no meaning of its own.
- If the thing is a content card with sections, that's \`QCard\`.
- If it's a page being centered at a set width, that's **Container**.

## Implementation
\`Box → custom (DsBox.vue)\`. With nothing set you get \`padding\` 4, \`radius\` \`md\` and no shadow, background or border. Give \`padding\` something other than 1 to 6 and it goes to CSS as written.

\`\`\`
padding 1..6    → --ds-space-N
radius          → --ds-radius-sm | -md | -lg | -pill
elevation 1..4  → --ds-shadow-N
\`\`\`
` } } },
  argTypes: {
    padding: { control: 'select', options: [1,2,3,4,5,6] },
    radius: { control: 'select', options: ['sm','md','lg','pill'] },
    elevation: { control: 'select', options: [0,1,2,3,4] },
    bg: { control: 'select', options: ['','primary','secondary','accent'] },
    bordered: { control: 'boolean' },
  },
  args: { padding: 4, radius: 'md', elevation: 2, bg: '', bordered: false },
}
export const Basic = {
  render: (args) => ({ components: { DsBox }, setup: () => ({ args }), template: `<ds-box v-bind="args" style="max-width:280px">Token-driven box</ds-box>` }),
}
export const Elevations = {
  render: () => ({ components: { DsBox }, setup: () => ({ levels: [0,1,2,3,4] }), template: `
    <div class="row q-gutter-lg">
      <ds-box v-for="l in levels" :key="l" :elevation="l" radius="lg" bg="" style="width:90px;height:70px" class="bg-white flex flex-center">{{ l }}</ds-box>
    </div>` }),
}
