/** APPLICATION COMPONENTS / Loading Indicator → QSpinner + inline loading states. */
export default {
  id: 'eventpipe-admin-components-feedback-status-loading-indicator', title: 'Design System/Components/Feedback & Status/Loading Indicator',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A loading indicator is how the screen says it's busy when there isn't a percentage to show.

## Design
These are Quasar's own spinners, all colored \`primary\`.

In **Spinners** there are four of them side by side, which are \`QSpinner\`, \`QSpinnerDots\`, \`QSpinnerGears\` and \`QSpinnerBall\`. **Sizes** takes the plain one and runs it from 16 px up to 64 px.

**In Button And Page** is where you see it inline. There's a \`QBtn\` with \`loading\` set, once filled and once as an outline, and under those there's a bordered block with a 24 px spinner sitting next to the words "Loading requests…".

## Rules
- Use a spinner when the wait has no known length.
- For a placeholder in the shape of the content, use **Skeleton**.
- Bars and rings that show a value are on the **Progress** page.

## Implementation
There's no file to import, because it's \`QSpinner\` and its variants, plus \`loading\` on a \`QBtn\`.
` } } },
}

export const Spinners = {
  render: () => ({ template: `
    <div class="row items-center q-gutter-xl">
      <q-spinner color="primary" size="32px" />
      <q-spinner-dots color="primary" size="40px" />
      <q-spinner-gears color="primary" size="36px" />
      <q-spinner-ball color="primary" size="36px" />
    </div>` }),
}

export const Sizes = {
  render: () => ({ template: `
    <div class="row items-center q-gutter-xl">
      <q-spinner color="primary" size="16px" />
      <q-spinner color="primary" size="24px" />
      <q-spinner color="primary" size="40px" />
      <q-spinner color="primary" size="64px" />
    </div>` }),
}

export const InButtonAndPage = {
  render: () => ({ template: `
    <div class="column q-gutter-lg">
      <div class="row q-gutter-sm">
        <q-btn color="primary" no-caps loading label="Saving" />
        <q-btn outline color="primary" no-caps loading label="Loading" />
      </div>
      <div class="row items-center q-gutter-sm text-grey-7" style="padding:24px; border:1px solid var(--ds-color-border); border-radius:var(--ds-radius-lg); max-width:360px; justify-content:center;">
        <q-spinner color="primary" size="24px" /> Loading requests…
      </div>
    </div>` }),
}
