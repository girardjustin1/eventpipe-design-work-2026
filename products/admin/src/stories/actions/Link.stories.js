/** COMPONENTS / Actions / Link → DsLink.vue (inline text link). */
import DsLink from '../../components/DsLink.vue'

export default {
  id: 'eventpipe-admin-components-actions-link', title: 'Design System/Components/Actions/Link',
  component: DsLink,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A link is the inline text link, the kind that sits inside a sentence. There are four of them in the **Variations** example: one in a sentence, one that's always underlined, one in the subtle tone and an external one.

## Design
It isn't more than a plain anchor. It's in the brand color at weight 700, and the underline only shows on hover unless \`underline\` is set to \`always\` or \`none\`. The second tone, \`subtle\`, swaps the brand color for the subtle text color.

Set \`external\` and the link opens in a new tab, picks up \`rel="noopener noreferrer"\` and gets a small open-in-new icon after its text. When it has keyboard focus there's a 2 px outline around it.

## Implementation
The component is \`DsLink.vue\`, and its props are \`href\` (default \`#\`), \`tone\` (\`brand\` or \`subtle\`), \`underline\` (\`hover\`, \`always\` or \`none\`) and \`external\`.
` } } },
  argTypes: {
    tone: { control: 'select', options: ['brand', 'subtle'] },
    underline: { control: 'select', options: ['hover', 'always', 'none'] },
    external: { control: 'boolean' },
  },
}

export const Default = { render: (args) => ({ components: { DsLink }, setup: () => ({ args }), template: `<ds-link v-bind="args">Inventory Requests</ds-link>` }) }

export const Variations = {
  render: () => ({
    components: { DsLink },
    template: `
      <div class="column q-gutter-md">
        <div>In a sentence, see the <ds-link>request details</ds-link> for more.</div>
        <div><ds-link underline="always">Always underlined</ds-link></div>
        <div><ds-link tone="subtle">Subtle link</ds-link></div>
        <div><ds-link external href="https://example.com">External link</ds-link></div>
      </div>`,
  }),
}
