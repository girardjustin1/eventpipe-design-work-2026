/** COMPONENTS / Typography & Content / Heading → DsText.vue heading variants. */
import DsText from '../../components/DsText.vue'

export default {
  id: 'eventpipe-admin-components-typography-content-heading', title: 'Design System/Components/Typography & Content/Heading',
  component: DsText,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Headings in the admin aren't their own component. They're **DsText** with one of five heading variants: \`display\`, \`h1\`, \`h2\`, \`h3\` and \`h4\`.

## Design
The \`variant\` decides how the heading looks and \`as\` decides the tag, and the two don't know about each other. \`as\` is a \`span\` unless you set it, so every heading has to say what it is, the way the example does with \`as="h2"\` and \`variant="h2"\`. It also means the display size can sit on an \`h1\`, which the first line of the example does.

Sizes run from 2rem for \`display\` down to 1rem for \`h4\`, and all five are weight 700. The last line of the example is \`overline\`, a 0.75rem uppercase label, shown in the subtle tone.

## Implementation
\`DsText.vue\`. The **Text** page has every variant and tone.
` } } },
}

export const Levels = {
  render: () => ({
    components: { DsText },
    template: `
      <div class="column q-gutter-md">
        <ds-text as="h1" variant="display">Display</ds-text>
        <ds-text as="h1" variant="h1">Heading 1</ds-text>
        <ds-text as="h2" variant="h2">Heading 2</ds-text>
        <ds-text as="h3" variant="h3">Heading 3</ds-text>
        <ds-text as="h4" variant="h4">Heading 4</ds-text>
        <ds-text variant="overline" tone="subtle">Overline</ds-text>
      </div>`,
  }),
}
