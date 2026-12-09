/**
 * DATA DISPLAY / Typography  →  Quasar: NONE (custom tokens + classes)
 *
 * Quasar has no <Typography> component. It ships utility classes
 * (text-h1..h6, text-subtitle1/2, text-body1/2, text-caption, text-overline).
 * We extend those in src/css/typography.scss with brand tokens + .text-display
 * and .text-lead. Use classes — not a component — for text.
 */
const meta = {
  title: 'Design System/Components/Typography & Content/Typography',
  id: 'presto-booking-components-typography-content-typography',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Type in Presto is set with classes and not with a component. This page shows the classes in use: the scale, the weights and the colors.

## Design
Quasar has no typography component. What it ships is classes (\`text-h1\` to \`text-h6\`, the subtitles, body, caption and overline), and Presto adds two of its own, \`.text-display\` and \`.text-lead\`. Because the style is a class, the tag stays whatever the content calls for, an \`<h1>\` or a \`<p>\`.

The font is PT Sans, and it ships only 400 and 700. So headings and \`.text-display\` are 700, and the subtitle, body, caption and overline classes use \`--ds-font-weight-medium\`, which resolves to 400. The \`light\` and \`medium\` weight classes come out at 400 as well.

| Class | Use |
| --- | --- |
| \`.text-display\` | Hero headline, 3.5rem (Presto class) |
| \`.text-h1\`…\`.text-h6\` | Headings: Quasar's sizes, PT Sans at 700 |
| \`.text-lead\` | Intro paragraph, 1.25rem (Presto class) |
| \`.text-subtitle1\` / \`.text-subtitle2\` | Section subtitles |
| \`.text-body1\` / \`.text-body2\` | Body copy |
| \`.text-caption\` | Captions and helper text |
| \`.text-overline\` | Eyebrow labels |
| \`.text-weight-regular\` / \`.text-weight-bold\` | Weight: 400 and 700 |
| \`.text-{primary,secondary,accent,grey-7,…}\` | Quasar's color classes |

## Rules
- One \`.text-display\` or \`.text-h1\` per page.
- Pick the heading tag the page structure needs first, and then a class for the size.
- Don't skip a level to get a size, and don't use a heading class only to make text big.
- Keep body lines to about 60 to 75 characters, so they stay readable.

## Implementation
\`Typography → custom tokens and classes\`. There's no component.

The two Presto classes, the font family and the weight overrides are in \`src/css/typography.scss\`, and the weight tokens are in \`src/css/tokens.scss\`. **Foundations / Typography** lists the token values.
`,
      },
    },
  },
}
export default meta

/** A heading with a lead paragraph. */
export const Basic = {
  render: () => ({
    template: `
      <div style="max-width:640px">
        <h1 class="text-h2 q-mb-sm">Design that scales</h1>
        <p class="text-lead">A consistent type system keeps every prototype on-brand.</p>
      </div>`,
  }),
}

/** The full type scale (states = sizes here). */
export const Scale = {
  parameters: { docs: { description: { story: 'The complete type scale, largest to smallest.' } } },
  render: () => ({
    template: `
      <div class="column q-gutter-sm" style="max-width:720px">
        <div class="text-display">Display</div>
        <div class="text-h1">Heading 1</div>
        <div class="text-h2">Heading 2</div>
        <div class="text-h3">Heading 3</div>
        <div class="text-h4">Heading 4</div>
        <div class="text-h5">Heading 5</div>
        <div class="text-h6">Heading 6</div>
        <div class="text-subtitle1">Subtitle 1</div>
        <div class="text-subtitle2">Subtitle 2</div>
        <div class="text-body1">Body 1: the default paragraph size.</div>
        <div class="text-body2">Body 2: slightly smaller body text.</div>
        <div class="text-caption">Caption: helper and metadata text.</div>
        <div class="text-overline">OVERLINE</div>
      </div>`,
  }),
}

/** The weight and color classes. PT Sans has two weights, so light, regular and medium all render at 400. */
export const Variants = {
  render: () => ({
    template: `
      <div class="column q-gutter-xs">
        <div class="text-body1 text-weight-light">Weight: light</div>
        <div class="text-body1 text-weight-regular">Weight: regular</div>
        <div class="text-body1 text-weight-medium">Weight: medium</div>
        <div class="text-body1 text-weight-bold">Weight: bold</div>
        <div class="text-body1 text-primary">Color: primary</div>
        <div class="text-body1 text-accent">Color: accent</div>
        <div class="text-body1 text-negative">Color: negative</div>
        <div class="text-body1 text-grey-7">Color: grey-7</div>
      </div>`,
  }),
}
