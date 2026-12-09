/** COMPONENTS / Typography & Content / Paragraph → DsText.vue body block. */
import DsText from '../../components/DsText.vue'

export default {
  id: 'eventpipe-admin-components-typography-content-paragraph', title: 'Design System/Components/Typography & Content/Paragraph',
  component: DsText,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A paragraph in the admin is **DsText** rendered as a \`p\`. Body copy comes in two sizes, and there's a caption size below them.

## Design
\`body-lg\` is 1.0625rem, \`body\` is 0.9375rem and it's the default, and \`caption\` is 0.8125rem. DsText sets its own margin to zero, so the space between paragraphs has to come from the layout around them. In the example that's a Quasar gutter.

## Rules
- Use \`body-lg\` for a lead-in or an intro.
- \`body\` is the default reading size.
- \`caption\` is for helper and secondary text below a field or a picture.

## Implementation
\`DsText.vue\`, with \`as="p"\`.
` } } },
}

export const Sizes = {
  render: () => ({
    components: { DsText },
    template: `
      <div class="column q-gutter-md" style="max-width:560px">
        <ds-text as="p" variant="body-lg">Large paragraph, for lead-ins and intros. Duis mollis, est non commodo luctus, nisi erat porttitor ligula.</ds-text>
        <ds-text as="p" variant="body">Body paragraph, the default reading size. Maecenas sed diam eget risus varius blandit sit amet non magna. Cras mattis consectetur purus sit amet fermentum.</ds-text>
        <ds-text as="p" variant="caption" tone="subtle">Caption, for helper and secondary text below fields or media.</ds-text>
      </div>`,
  }),
}
