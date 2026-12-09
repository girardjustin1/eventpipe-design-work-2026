import DsStack from '../../components/DsStack.vue'

/**
 * LAYOUT / Stack  →  Quasar: NONE (custom local wrapper: DsStack.vue)
 *
 * Quasar has no Stack component. DsStack is a thin flexbox primitive over
 * Quasar's flex utilities + a gap token.
 */
const meta = {
  title: 'Design System/Components/Layout & Structure/Stack',
  id: 'presto-booking-components-layout-structure-stack',
  component: DsStack,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Stack puts its children in a line, across or down, and keeps the same gap between each of them. Quasar has nothing like it, so there's \`src/components/DsStack.vue\`.

## Design
It's a flex container. It's there so a row of buttons doesn't have flex and gutter classes typed out by hand each time, and so the gap comes off the spacing scale.

\`gap\` is a step on that scale, 1 to 6, which is \`--ds-space-1\` to \`--ds-space-6\`. Anything that isn't 1 to 6 goes to CSS as written.

## Rules
- Use it for a row of buttons, a column of form fields or a toolbar.
- Keep \`gap\` on 1 to 6. If you pass a pixel value you're off the token scale.
- It only goes one way. If the layout goes two, that's **Grid** (Quasar's \`.row\` and \`.col-*\`).
- Don't nest a pile of Stacks where a Grid would be clearer.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| \`direction\` | \`'row' \\| 'column'\` | \`column\` | Main axis |
| \`gap\` | number \\| string | \`4\` | 1 to 6 map to \`--ds-space-N\`; any other value is raw CSS |
| \`align\` | string | \`stretch\` | \`align-items\` |
| \`justify\` | string | \`start\` | \`justify-content\` |
| \`wrap\` | boolean | \`false\` | Allow wrapping |
| \`inline\` | boolean | \`false\` | \`inline-flex\` instead of \`flex\` |

## Implementation
\`Stack → custom (DsStack.vue)\`. Nothing from Quasar sits under it. The flex styles are typed straight into the component as inline styles.

\`\`\`vue
<DsStack direction="row" gap="3" align="center">
  <q-btn ... /><q-btn ... />
</DsStack>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    gap: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    justify: { control: 'select', options: ['start', 'center', 'end', 'space-between'] },
    wrap: { control: 'boolean' },
  },
  args: { direction: 'row', gap: 3, align: 'center', justify: 'start', wrap: false },
}
export default meta

const swatch = `
  <div class="bg-primary text-white flex flex-center" style="width:64px;height:64px;border-radius:8px">1</div>
  <div class="bg-secondary text-white flex flex-center" style="width:64px;height:64px;border-radius:8px">2</div>
  <div class="bg-accent text-white flex flex-center" style="width:64px;height:64px;border-radius:8px">3</div>
`

/** Basic example. Use the Controls to change direction, gap and alignment. */
export const Basic = {
  render: (args) => ({
    components: { DsStack },
    setup: () => ({ args }),
    template: `<ds-stack v-bind="args">${swatch}</ds-stack>`,
  }),
}

/** Common states: row vs column. */
export const Directions = {
  render: () => ({
    components: { DsStack },
    template: `
      <div class="q-gutter-lg">
        <div><div class="text-caption q-mb-xs">direction="row"</div>
          <ds-stack direction="row" gap="3">${swatch}</ds-stack></div>
        <div><div class="text-caption q-mb-xs">direction="column"</div>
          <ds-stack direction="column" gap="2">${swatch}</ds-stack></div>
      </div>`,
  }),
}

/** Variants: gap scale 1 to 6. */
export const GapScale = {
  render: () => ({
    components: { DsStack },
    setup: () => ({ gaps: [1, 2, 3, 4, 5, 6] }),
    template: `
      <div class="column q-gutter-md">
        <div v-for="g in gaps" :key="g">
          <div class="text-caption q-mb-xs">gap="{{ g }}"</div>
          <ds-stack direction="row" :gap="g">${swatch}</ds-stack>
        </div>
      </div>`,
  }),
}
