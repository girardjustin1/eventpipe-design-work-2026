/**
 * FOUNDATIONS / Typography (the scale & tokens)
 * Companion to "Data Display / Typography" (which shows applying it).
 * Quasar has no Typography component. Type comes from classes and tokens (typography.scss).
 */
const meta = {
  id: 'eventpipe-admin-foundations-typography', title: 'Design System/Foundations/Typography',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The type system: one font, a fixed scale and three weight tokens. Quasar supplies
the heading, subtitle, body, caption and overline classes, and
\`src/css/typography.scss\` adds two more and sets the weights. See
**Typography & Content** for the components that apply it.

## Family
\`--ds-font-family: 'Product Sans', -apple-system, …\` (Quasar gets the same face through \`$typography-font-family\`).

## Scale
| Class | Role |
| --- | --- |
| \`.text-display\` | hero headline (added in \`typography.scss\`) |
| \`.text-h1\`…\`.text-h6\` | headings |
| \`.text-lead\` | intro paragraph (added in \`typography.scss\`) |
| \`.text-subtitle1/2\` | section subtitles |
| \`.text-body1/2\` | body copy |
| \`.text-caption\` | helper / metadata |
| \`.text-overline\` | eyebrow labels |

## Weights
\`--ds-font-weight-regular\` (400), \`--ds-font-weight-medium\` (500) and \`--ds-font-weight-bold\` (700). Quasar's \`.text-weight-regular\`, \`.text-weight-medium\` and \`.text-weight-bold\` classes apply the same three weights.
`,
      },
    },
  },
}
export default meta

export const Scale = {
  render: () => ({
    template: `
      <div class="column q-gutter-sm" style="max-width:720px">
        <div class="text-display">Display</div>
        <div class="text-h1">Heading 1</div>
        <div class="text-h3">Heading 3</div>
        <div class="text-h5">Heading 5</div>
        <div class="text-subtitle1">Subtitle 1</div>
        <div class="text-body1">Body 1: default paragraph size.</div>
        <div class="text-caption">Caption: helper text.</div>
        <div class="text-overline">OVERLINE</div>
      </div>`,
  }),
}
