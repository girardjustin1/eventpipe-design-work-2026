// LAYOUT / Card — the standard surface card used across the app.
import DsCard from '../../components/DsCard.vue'

export default {
  title: 'Design System/Components/Layout & Structure/Card',
  id: 'presto-booking-components-layout-structure-card',
  component: DsCard,
  tags: ['autodocs'],
  argTypes: {
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
    radius: { control: 'inline-radio', options: ['md', 'lg'] },
    interactive: { control: 'boolean' },
  },
  args: { padding: 'md', radius: 'lg', interactive: false },
  parameters: { docs: { description: { component: `
## Overview
Card is the bordered box content sits in. It's on \`--ds-color-surface\` with a 1 px border, and it holds whatever you put in it.

## Design
It's here so nobody types out the background, border and radius by hand every time.

\`padding\` comes in four: \`none\`, \`sm\` at 14 px, \`md\` at 20 and \`lg\` at 28. Those numbers are set in the component, and they aren't spacing tokens. \`radius\` is \`md\` or \`lg\`, and both of those tokens are 4 px in Presto, so you won't see a difference.

\`interactive\` is for a card the guest can click. Hover it and the border goes darker and shadow level 2 comes in. The rest of the time it's flat, which isn't true of a Quasar QCard: \`app.scss\` gives every one of those shadow level 2.

## Implementation
\`DsCard.vue\`. With nothing set it's \`padding\` \`md\` and \`radius\` \`lg\`. \`tag\` changes the element it renders, which is a \`div\` otherwise.

\`\`\`html
<ds-card padding="lg"><h3>Title</h3><p>Body…</p></ds-card>
\`\`\`
` } } },
}

export const Basic = {
  render: (args) => ({
    components: { DsCard },
    setup: () => ({ args }),
    template: `<ds-card v-bind="args" style="max-width:420px">
      <h3 style="margin:0 0 6px;font-weight:800;color:var(--ds-color-text)">The Grand Plaza</h3>
      <p style="margin:0;color:var(--ds-color-text-subtle)">Downtown · 8.6/10 Excellent · from $189/night</p>
    </ds-card>`,
  }),
}

export const Padding = {
  render: () => ({
    components: { DsCard },
    template: `<div style="display:flex;flex-wrap:wrap;gap:16px">
      <ds-card padding="sm" style="width:160px"><small style="color:var(--ds-color-text-subtle)">padding sm</small></ds-card>
      <ds-card padding="md" style="width:160px"><small style="color:var(--ds-color-text-subtle)">padding md</small></ds-card>
      <ds-card padding="lg" style="width:160px"><small style="color:var(--ds-color-text-subtle)">padding lg</small></ds-card>
    </div>`,
  }),
}

export const Interactive = {
  render: () => ({
    components: { DsCard },
    template: `<ds-card interactive style="max-width:420px">
      <strong style="color:var(--ds-color-text)">Clickable card</strong>
      <p style="margin:4px 0 0;color:var(--ds-color-text-subtle)">Hover to see the border + shadow affordance.</p>
    </ds-card>`,
  }),
}
