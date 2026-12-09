/** COMPONENTS / Typography & Content / Text → DsText.vue (inline text primitive). */
import DsText from '../../components/DsText.vue'

export default {
  id: 'eventpipe-admin-components-typography-content-text', title: 'Design System/Components/Typography & Content/Text',
  component: DsText,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
There's one text component in the admin, \`DsText\`, and it sets the type for body copy, headings and captions. The **Heading** and **Paragraph** pages are this same component with different props.

## Design
You make three choices with it. \`variant\` picks a step on the type scale, \`tone\` picks the color, and \`as\` picks the tag, which is a \`span\` unless you say otherwise.

There are nine variants, which are \`display\`, \`h1\` to \`h4\`, \`body-lg\`, \`body\`, \`caption\` and \`overline\`. Only the heading ones and \`overline\` set a weight, and it's 700. The body ones take whatever weight is around them, so if you need to force it there's a \`weight\` prop that takes \`bold\` or \`regular\`.

Tone is the color, and each one maps to a text color token. You get \`default\`, \`subtle\`, \`subtlest\`, \`brand\`, \`danger\`, \`success\` and \`inverse\`.

## Implementation
It's in \`DsText.vue\`, and if you pass nothing you get \`as="span"\`, \`variant="body"\` and \`tone="default"\`. The sign-up and login screens in this Storybook use it.
` } } },
  argTypes: {
    variant: { control: 'select', options: ['display', 'h1', 'h2', 'h3', 'h4', 'body-lg', 'body', 'caption', 'overline'] },
    tone: { control: 'select', options: ['default', 'subtle', 'subtlest', 'brand', 'danger', 'success'] },
  },
  args: { variant: 'body', tone: 'default' },
}

export const Playground = { render: (args) => ({ components: { DsText }, setup: () => ({ args }), template: `<ds-text v-bind="args">The quick brown fox jumps over the lazy dog.</ds-text>` }) }

export const Tones = {
  render: () => ({
    components: { DsText },
    template: `
      <div class="column q-gutter-xs">
        <ds-text tone="default">Default text</ds-text>
        <ds-text tone="subtle">Subtle text</ds-text>
        <ds-text tone="subtlest">Subtlest text</ds-text>
        <ds-text tone="brand">Brand text</ds-text>
        <ds-text tone="success">Success text</ds-text>
        <ds-text tone="danger">Danger text</ds-text>
      </div>`,
  }),
}
