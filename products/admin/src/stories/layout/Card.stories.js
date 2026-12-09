// LAYOUT / Card — the standard surface card used across the app.
import DsCard from '../../components/DsCard.vue'

export default {
  id: 'eventpipe-admin-components-layout-structure-card', title: 'Design System/Components/Layout & Structure/Card',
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
Card is the box content sits in. It's on \`--ds-color-surface\` with a light border and a soft glow around it, and it holds whatever you put in it.

## Design
It's here so nobody types out the background, border and radius by hand every time. That border and glow aren't its own. They're what \`app.scss\` already puts on every QCard, so the two read as one system.

\`padding\` comes in four: \`none\`, \`sm\` at 14 px, \`md\` at 20 and \`lg\` at 28. Those numbers are set in the component, and they aren't spacing tokens. \`radius\` is \`md\` or \`lg\`. Every radius step in the admin system is 4 px, which \`tokens.scss\` describes as a uniform 4 px system, so the two look the same.

\`interactive\` is for a card that can be clicked. Hover it and the border goes darker and shadow level 2 comes in where the glow was.

\`DsChartCard\` and \`DsMetricCard\`, the two chart cards, are both this card with more put inside.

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
      <h3 style="margin:0 0 6px;font-weight:800;color:var(--ds-color-text)">2026 - Mid-Atlantic Lacrosse Classic</h3>
      <p style="margin:0;color:var(--ds-color-text-subtle)">Columbia, MD · Fri, 07/24/2026 - Sun, 07/26/2026 · 1,200 room night goal</p>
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
